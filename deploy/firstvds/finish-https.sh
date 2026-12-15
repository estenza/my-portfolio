#!/usr/bin/env bash
set -u

domain=vadimzaripov.ru
vds_ip=155.212.169.52
config=/etc/nginx/conf.d/vadimzaripov.conf
https_config=/root/nginx.portfolio-https.conf

for attempt in $(seq 1 288); do
    delegation=$(dig +time=2 +tries=1 @a.dns.ripn.net "$domain" NS +noall +authority +answer)
    apex=$(dig +time=2 +tries=1 @8.8.8.8 "$domain" A +short)
    www=$(dig +time=2 +tries=1 @8.8.8.8 "www.$domain" A +short)

    if grep -qi 'ns1\.reg\.ru\.' <<< "$delegation" &&
       [[ "$apex" == "$vds_ip" && "$www" == "$vds_ip" ]]; then
        if certbot certonly --webroot -w /var/www/letsencrypt \
            -d "$domain" -d "www.$domain" --non-interactive --agree-tos; then
            cp "$config" "${config}.pre-https"
            cp "$https_config" "$config"
            if nginx -t && systemctl reload nginx; then
                rm -f /var/www/letsencrypt/.well-known/acme-challenge/codex-check
                sed -i '/codex-firstvds-portfolio/d' /root/.ssh/authorized_keys
                echo "HTTPS_READY $(date -Is)"
                exit 0
            fi
            cp "${config}.pre-https" "$config"
            systemctl reload nginx
        fi
    fi

    echo "WAITING_FOR_DNS_OR_CERT attempt=$attempt $(date -Is)"
    sleep 300
done

echo "HTTPS_SETUP_TIMEOUT $(date -Is)" >&2
exit 1

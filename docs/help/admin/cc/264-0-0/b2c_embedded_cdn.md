---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56d91ba7947eb3fc70f3c836db1bfa0fb7a1c9521967b3b65926f81a05383118
title: Embedded CDN
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_embedded_cdn.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_embedded_cdn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3774ae07a26fdc1931ba6c309cebad25861aba6a20d568eed18d3eb68bcc9497
description: Salesforce B2C Commerce includes an embedded content delivery network (eCDN) that serves content from locations close to your shoppers for fast response times. eCDN also absorbs high or sudden increases in traffic, so your sites stay fast and responsive as demand grows.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Embedded CDN

Salesforce B2C Commerce includes an embedded content delivery network (eCDN) that serves content from locations close to your shoppers for fast response times. eCDN also absorbs high or sudden increases in traffic, so your sites stay fast and responsive as demand grows.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

- **[Embedded CDN Overview](https://help.salesforce.com/s/articleView?id=cc.b2c_embedded_cdn_overview.htm&release=264.0.0&type=5)**  
    Salesforce B2C Commerce includes an embedded content delivery network (eCDN) that accelerates site performance and content delivery. The eCDN serves content from locations close to your shoppers for fast response times, and supports web application firewall (WAF) and HTTP Strict Transport Security (HSTS).
- **[Set Up eCDN Zones and Hostnames](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_ecdn_zones_and_hostnames.htm&release=264.0.0&type=5)**  
    Create embedded CDN (eCDN) zones and add the hostnames that route your Salesforce B2C Commerce storefront traffic through the CDN. Use Default Domain for a Salesforce-managed hostname, or add your own custom hostnames and site URL aliases.
- **[Manage SSL Certificates for eCDN Zones in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_ssl_certificates_for_ecdn_zones.htm&release=264.0.0&type=5)**  
    Proxy zones require a valid SSL certificate. Use an eCDN-managed certificate that Salesforce issues and renews automatically, or upload a self-managed certificate in Business Manager and renew it before it expires. After you add or update a certificate, map DNS to route hostname traffic to its eCDN zone.
- **[eCDN Zone Settings in Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_a_zone.htm&release=264.0.0&type=5)**  
    Use the Configure Zone screen in Business Manager to manage settings for an embedded CDN (eCDN) zone for B2C Commerce, including certificates, security rules, performance, custom pages, notifications, and logs.
- **[Legacy Zones and Proxy Zone Migration](https://help.salesforce.com/s/articleView?id=cc.b2c_migrating_proxy_zones.htm&release=264.0.0&type=5)**  
    Migrate legacy zones to proxy zones by using B2C Commerce Business Manager or the CDN-API. Proxy zones give you standard eCDN configuration and the latest security features, and they prevent common hierarchy-assignment issues.
- **[Configure an External CDN or Third-Party Proxy](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_an_external_cdn.htm&release=264.0.0&type=5)**  
    Use your own content delivery network (CDN) with Salesforce B2C Commerce's embedded CDN to deliver static and dynamic content to your customers. Deploy your CDN (or a reverse proxy) in front of B2C Commerce to improve performance and security, or to provide extra functionality.
- **[eCDN Caching and Cache Fingerprinting](https://help.salesforce.com/s/articleView?id=cc.b2c_ecdn_caching_and_fingerprinting.htm&release=264.0.0&type=5)**  
    B2C Commerce eCDN caches static storefront content on edge servers, which are servers located close to your shoppers, and refreshes it automatically using a fingerprint value in each content asset's URL. Understand how caching and fingerprinting work before you clear the cache or add cache rules for dynamic content.
- **[eCDN Web Application Firewall (WAF)](https://help.salesforce.com/s/articleView?id=cc.b2c_waf_protection.htm&release=264.0.0&type=5)**  
    The embedded CDN (eCDN) web application firewall (WAF) is a layer 7 defense that inspects HTTP and HTTPS traffic to your B2C Commerce storefront and blocks requests that try to exploit code-level vulnerabilities. WAF is enabled by default when you create a Proxy Zone and is one part of a multitiered approach to bad-actor mitigation.
- **[HTTP Strict Transport Security (HSTS) for eCDN](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_hsts.htm&release=264.0.0&type=5)**  
    HTTP Strict Transport Security (HSTS) secures your B2C Commerce site by instructing web browsers to access your domain using only HTTPS, which prevents downgrade attacks. You enable and disable HSTS per eCDN zone in Business Manager.
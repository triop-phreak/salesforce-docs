---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47e64d5cc662f1112ac11ff731b10d6f742d7138de274af9c873cca6dca01ca5
title: Embedded CDN Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_embedded_cdn_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_embedded_cdn_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72cb352d0fc88153a254fea2e88b589d4a2257658e4c5b62d55f5067e81b4fe2
description: Salesforce B2C Commerce includes an embedded content delivery network (eCDN) that accelerates site performance and content delivery. The eCDN serves content from locations close to your shoppers for fast response times, and supports web application firewall (WAF) and HTTP Strict Transport Security (HSTS).
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Embedded CDN Overview

Salesforce B2C Commerce includes an embedded content delivery network (eCDN) that accelerates site performance and content delivery. The eCDN serves content from locations close to your shoppers for fast response times, and supports web application firewall (WAF) and HTTP Strict Transport Security (HSTS).

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

B2C Commerce customers are part of a growing worldwide content delivery network built for scale. When you streamline connections between shoppers and retailers, every B2C Commerce site renders fast and efficiently from whatever device a shopper is using.

You can also manage proxy zones programmatically. See [CDN Zones](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones.html) in the developer documentation.

## eCDN Zone Types

The eCDN organizes your hostnames into zones. There are three zone types:

- **Proxy zone:** Any new zone created in the eCDN. Business Manager translates the proxy zone name, so customers don't see it. A proxy zone's name ends with `cc-ecdn.net`, its DNS CNAME starts with `commcloud`, and you configure it in Business Manager or with the CDN API.
- **Legacy zone (root zone):** A zone that includes the customer domain name, for example, `brand.com`. See [Legacy Zones and Proxy Zone Migration](https://help.salesforce.com/s/articleView?id=cc.b2c_migrating_proxy_zones.htm&release=264.0.0&type=5 "Migrate legacy zones to proxy zones by using B2C Commerce Business Manager or the CDN-API. Proxy zones give you standard eCDN configuration and the latest security features, and they prevent common hierarchy-assignment issues.").
- **SCAPI zone:** A Salesforce-managed zone that fronts Salesforce Commerce API (SCAPI) traffic and is auto-provisioned for Development, Staging, and Production. You configure a subset of eCDN controls for the SCAPI zone from the Production instance. See [SCAPI Zone Support for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_scapi_zone.htm&release=264.0.0&type=5 "A SCAPI zone is the Salesforce-managed eCDN zone that fronts Salesforce Commerce API (SCAPI) traffic. Starting with B2C Commerce 26.10, the Production instance includes a subset of eCDN security controls and analytics for this zone in Business Manager and the CDN API, with no support case required.").

To determine a zone's type in Business Manager, go to **Administration** | **Sites** | **Embedded CDN Settings** and find the hostname. If the DNS CNAME starts with `commcloud`, the zone is a proxy zone.

## Where the eCDN Is Available

The embedded CDN, which includes the eCDN console in Business Manager, is available on all Primary Instance Group (PIG) instance types: Development, Staging, and Production. The embedded CDN is also available on Secondary Instance Group (SIG) instances, including On-Demand Sandboxes (ODS). The eCDN for your custom hostnames (subdomains) requires configuration before you can route traffic to B2C Commerce.

Configure subdomains of the same zone on the same B2C Commerce instance, or on different instances of different realms of the same retailer. For example, configure _www.shop.com_ on the Production instance, _test.shop.com_ on the Development instance, and _eu.shop.com_ on the Production instance of the EU realm. For help with configuring eCDN, contact Salesforce Customer Support.

## Managing the eCDN

Use either Business Manager or the CDN Zones API to manage the zones created to support the eCDN on your B2C Commerce Development, Staging, and Production instances.

Each instance, Development, Staging, and Production, has its own embedded CDN settings, which you manage individually. For example, a proxy zone in Production doesn't automatically replicate a corresponding proxy zone in the Development or Staging instances.

## Additional Configuration Notes

- Enable [Enforce HTTPS](https://help.salesforce.com/s/articleView?id=cc.b2c_enforce_https.htm&type=5&language=en_US) for all storefronts.
- The eCDN uses various cookies to maximize network resources, manage traffic, and protect sites from malicious traffic. For more information about these cookies, see [Understanding the Cloudflare Cookies](https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/).
- The eCDN also supports web application firewall (WAF) and HTTP Strict Transport Security (HSTS).
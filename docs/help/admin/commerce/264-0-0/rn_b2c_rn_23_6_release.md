---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf5fc8eaf96b568dac3526bda0db1490f7c002ca8822c3202418a81be5f5de72
title: 23.6 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_23_6_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_23_6_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b62b6b7b277c15675355872200a8ac92e284ee52e7ef750d13aa46ca5e55fb63
description: The B2C Commerce 23.6 release occurs May 11, 2023 through June 20, 2023.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 23.6 Release

The B2C Commerce 23.6 release occurs May 11, 2023 through June 20, 2023.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Enhance Storefront Search Scale and Performance](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_search_setting.htm&release=264.0.0&type=5)**  
    Enhance the scale and performance of storefront search for keyword search and product browsing with the new B2C Commerce search settings option. Improve page load times for large product catalogs when processing search results that exceed a configurable threshold. Shoppers get quicker results when performing a keyword search, refinement calculation, product grouping, sorting, and category browsing. For example, if your storefront doesn’t use search refinement counts in the refinement bar, a setting is available to improve refinement calculation and search and category page load times.
- **[Validate Hostnames for Certificates](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_validate_hostname_for_certs.htm&release=264.0.0&type=5)**  
    B2C Commerce now validates the hostname in the HTTPS certificate for outgoing connections. Validating the hostname eliminates the chance that a connection is made to the wrong host. To identify failed verifications, search the logs with the keyword phrase: Host name verification failed. This validation can be disabled on specific requests using the new `setHostNameVerification` method on the HTTPClient script API.
- **[Auto Renew CDN Certificates](https://help.salesforce.com/s/articleView?id=commerce.rn_auto_renew_cdn_certificates.htm&release=264.0.0&type=5)**  
    Starting May 19, 2023, if you can self-manage your custom SSL certificates, you have the option to configure eCDN managed provisioned SSL certificates for automatic renewal. Auto renewing a certificate saves time and keeps you from missing deadlines. It also improves managing eCDN on staging instances. You can configure auto renewing certificates for development, staging, and production instances. Auto renewal is available only for eCDN managed certificates and only with the CDN-API. You can renew up to 5 auto-renewing certificates per realm at no additional cost.
- **[Set Up Custom Firewall Rules with the CDN-API](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_set_up_custom_firewall_rules.htm&release=264.0.0&type=5)**  
    To enable better rule enforcement, the B2C Commerce CDN-API now supports custom firewall rules. The API also provides custom firewall controls to target traffic from a specific path or user agent. Custom firewall rules are a superset of existing firewall rules, it will replace the existing firewall rules for IP, ASN, Geo, the existing firewall rules will be deprecated by February 1, 2024. All firewall rules will be deprecated by February 1, 2024.
- **[Set Up CDN Logpush](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_set_up_cdn_logpush.htm&release=264.0.0&type=5)**  
    You can use the CDN-API to store firewall events and CDN logpush for HTTP requests in your S3 bucket for immediate log visibility. The API supports visibility of HTTP requests and firewall events in the CDN logs. The logs are also available for eCDN implementations.
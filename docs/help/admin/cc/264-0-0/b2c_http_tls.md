---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8350eb2fe9c6471d46d761e40ca2ae571d638a5c105be0ce4132e6ea4542fbc
title: HTTPS / TLS in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_http_tls.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_http_tls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20f5b5b7e37c6495404908d31c41016a79ed7d3b0a4ecbbe92f975d7b807cb65
description: In HTTPS, the communication protocol is encrypted using transport layer security (TLS) or its predecessor, secure sockets layer (SSL). The protocol is also often referred to as HTTP over TLS, or HTTP over SSL.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# HTTPS / TLS in B2C Commerce

In HTTPS, the communication protocol is encrypted using transport layer security (TLS) or its predecessor, secure sockets layer (SSL). The protocol is also often referred to as HTTP over TLS, or HTTP over SSL.

Always use HTTPS to protect data as it traverses the network. In the absence of HTTPS, the data is sent in clear text, allowing an attacker to view sensitive information. We recommend that you set the configuration to enforce HTTPS, which redirects incoming pages that use HTTP to HTTPS. Configure the setting per site or for all sites of an instance. When you enforce HTTPS globally, Salesforce B2C Commerce ignores site-level settings. However, if you disable the global preference, the site-specific settings return to their previous values. Because TLS requires server certificates and mutual TLS (MTLS) requires client certificates, you must upload your certificates to your site’s keystore.

You can also configure B2C Commerce to use HTTP strict transport security (HSTS), which instructs web browsers to access your domain using only HTTPS. HSTS also prevents attackers from using downgrade attacks against your site. For extra security, you can enable _preload_, which forces web browsers to open your site in HTTPS the first time it’s requested. If your site contains insecure content and HSTS is enabled, the content doesn’t display on your shoppers' web browsers, making your site impossible to view. It’s important that you make sure that your site is fully secure before enabling HSTS.

You can also disable HSTS, but use this two-step process to avoid business interruption.

1. Allow shoppers to access your site using an insecure connection.
2. Stop your site from sending HSTS in the header.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note TLS 1.1 is no longer supported. Merchants must use TLS 1.2, which is the minimum-standard security protocol used by B2C Commerce to align with industry best practices for security and data integrity.
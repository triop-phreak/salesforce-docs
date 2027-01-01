---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64968252f9779cc51d2cda182a27777604e1832cfba8e9fd5b967363f7247790
title: Business Manager Email Configurator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_business_manager_email_configurator.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_business_manager_email_configurator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d8ae702c1bc5acefa0bda04f079dbaec78edc89875691806f21bf59be806ee0
description: Use the optional email settings to define your own Simple Mail Transfer Protocol (SMTP) server for B2C Commerce customer and platform email delivery.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Business Manager Email Configurator

Use the optional email settings to define your own Simple Mail Transfer Protocol (SMTP) server for B2C Commerce customer and platform email delivery.

If you define your own SMTP server, your customer email uses that server. If you don’t configure an SMTP server, your customer and platform email use the default SMTP server that Salesforce provides.

- **[Configure an SMTP Server for Business Manager Email](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_business_manager_email_settings.htm&release=264.0.0&type=5)**  
    To define your own SMTP server for B2C Commerce customer and platform email delivery, configure email settings. You can use the server for customer and platform email or customer email only. When you set the configurator for customer email only, the platform notification email uses the default SMTP server.
- **[Support for DKIM Authentication](https://help.salesforce.com/s/articleView?id=cc.b2c_support_for_dkim_authentication.htm&release=264.0.0&type=5)**  
    Salesforce B2C Commerce provides a solution on our first-party Point of Deployment (POD) that customers can use for their email requirements. This service supports DomainKeys Identified Mail (DKIM) and Sender Policy Framework (SPF) authentication. DKIM is an email authentication protocol that adds a cryptographic digital signature to outgoing emails. With DKIM, receivers can verify that the domain owner authorized the email and that it wasn’t altered in transit. DKIM helps reduce spam and phishing emails.
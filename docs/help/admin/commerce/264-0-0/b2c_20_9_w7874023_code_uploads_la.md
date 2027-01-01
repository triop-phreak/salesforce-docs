---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b833fa28d5914dc61a8f7ee2f0f87e760438d777b082ab00443244bebd269a0
title: Check Configuration for Secure Code Uploads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_9_w7874023_code_uploads_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_9_w7874023_code_uploads_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5848a78e0fe59eb7ffe8de69f9d45ec840723529b740289078f3c0bfe9c73b2a
description: Two-factor authentication (2FA) for code uploads to the staging instance is required. Direct code uploads to the production instance aren’t allowed. Starting August 10, 2020, we automatically make configuration changes to meet these requirements on instances not in compliance.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Check Configuration for Secure Code Uploads

Two-factor authentication (2FA) for code uploads to the staging instance is required. Direct code uploads to the production instance aren’t allowed. Starting August 10, 2020, we automatically make configuration changes to meet these requirements on instances not in compliance.

How: To check current access settings for code uploads, go to **Administration** | **Site Development** | **Development Setup**. The message under the **WebDAV Access/Cartridges** heading indicates whether code upload is allowed or disallowed on production instances and whether a client certificate is required on staging instances.

To set access settings for code uploads, go to **Administration** | **Global Preferences** | **Security** | **Access Restriction**. On the staging instance, select **Require Client Certificate for Code Uploads**. On the production instance, select **Disallow code uploads**. After an administrator configures these settings, the option to revert the settings is no longer visible on the Access Restriction page. Only Salesforce Customer Support can revert the settings.

#### See Also

- [Configure Secure Code Uploads](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/content/b2c_commerce/topics/site_development/b2c_configure_secure_code_uploads.html)
- [Two-Factor Authentication for Code Uploads FAQs](https://org62.my.salesforce.com/sfc/p/#000000000062/a/0M0000003Ajx/96aX1FkCc2mhRGH9zID7OkFEFH5f2axAc8l9odVP4V8)
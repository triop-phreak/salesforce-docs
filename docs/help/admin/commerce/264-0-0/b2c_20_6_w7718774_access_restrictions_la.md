---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36d657a461168d06ab6951f61b2d988995b8fab7f7939db512cb1e1ee92890b0
title: Set Access Restrictions for Uploading Code by August 1, 2020
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_6_w7718774_access_restrictions_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_6_w7718774_access_restrictions_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd3acea7fa43fe9d7697f898bf1fee464dc7b5420310064461fa7cc3840db8bc
description: For security reasons, you must disallow code uploads to production instances and require a client certificate for code uploads to staging instances. We mandated this configuration by April 1, 2020, but did not start proactive enforcement because of COVID-19. As of August 1, 2020, we will start proactive enforcement.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Access Restrictions for Uploading Code by August 1, 2020

For security reasons, you must disallow code uploads to production instances and require a client certificate for code uploads to staging instances. We mandated this configuration by April 1, 2020, but did not start proactive enforcement because of COVID-19. As of August 1, 2020, we will start proactive enforcement. 

How: To check current access settings for code uploads, go to **Site Development** | **Development Setup**. The message under the Cartridges heading indicates whether code upload is allowed or disallowed on production instances and whether a client certificate is required on staging instances. To set access settings for code uploads, go to **Global Preferences** | **Security** | **Access Restriction** | **Code Upload** | **.**. After an administrator disallows code uploads to production instances or specifies that a client certificate is required for code uploads to staging instances, the option to revert the settings is no longer visible on the Access Restriction page. Only Salesforce Customer Support can revert the settings.

#### See Also

- [Configure Secure Code Uploads](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/content/b2c_commerce/topics/site_development/b2c_configure_secure_code_uploads.html)
- [Two-Factor Authentication for Code Uploads FAQ](https://org62.my.salesforce.com/sfc/p/#000000000062/a/0M0000003Ajx/96aX1FkCc2mhRGH9zID7OkFEFH5f2axAc8l9odVP4V8)
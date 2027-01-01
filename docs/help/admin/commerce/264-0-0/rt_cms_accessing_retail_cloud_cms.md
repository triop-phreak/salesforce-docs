---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3b9a7744f69e5043e0cfce38f5b1ccd649e80e464c91c46ebeb44df7183ddd4
title: Accessing Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_accessing_retail_cloud_cms.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_accessing_retail_cloud_cms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9996e0863c7bcbde4c917b43e2d49f9392149045963cc06dd413a27203f39bcf
description: Access the Point of Sale Content Management System (CMS) using a custom URL after configuring Azure AD. Merchants use their designated URL slug and environment to reach the CMS.
products:
  - Commerce
release: "264"
---
# Accessing Point of Sale CMS

Access the Point of Sale Content Management System (CMS) using a custom URL after configuring Azure AD. Merchants use their designated URL slug and environment to reach the CMS.

After Azure AD and Point of Sale are set up, the merchant can access the CMS through a special URL. The normal login page using the Google authorization flow is ignored because it won't work for them.

The merchant entry point will be in the following format in their respective environments:

https://{ENV}.example.com/{MERCHANT\_IDENTIFIER}

- ENV - either labs or crm
- MERCHANT\_IDENTIFIER - URL slug that represents the company

THe URLs that the merchant uses to access the CMS in their respective environments are:

- Labs - https://salesforce.com.com/my-company
- CRM - https://crm.salesforce.com/my-company
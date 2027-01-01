---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9e36eee3ff204fb79a94e13d1fe57aa7e795d176a08f6f2388be95d4b2a39cc
title: Known Issues & Restrictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_app_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_app_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afdb7773c84ace37df7e93c109ec9d316ff7abff60319bfb719893d12ebc7673
description: Get details of known issues and restrictions with Point of Sale App Config Segmentation.
products:
  - Commerce
release: "264"
---
# Known Issues & Restrictions

Get details of known issues and restrictions with Point of Sale App Config Segmentation.

- Every merchant and region must have a default app config.
- Direct retrieval by tokens will override the flag, Is Default.
- An app config must always be set as a default. If the Is Default toggle is enabled and then turned off, a confirmation modal will prompt you to designate another app config as the default. There must always be one merchant default.
- Duplication of app configs is not supported. When defining the segment for an app config, if the segmentation criteria match those of another app config for the same merchant region/environment, you will receive an error message indicating that another app config is already targeted to that segment.
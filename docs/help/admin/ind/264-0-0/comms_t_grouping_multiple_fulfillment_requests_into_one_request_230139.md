---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 269cb1fb484ea6c490f8f6e726413c324c1183f87c782e5cb2c80e643974192a
title: Grouping Multiple Fulfillment Requests into One Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_grouping_multiple_fulfillment_requests_into_one_request_230139.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_grouping_multiple_fulfillment_requests_into_one_request_230139.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4929a2d2e80e111349152e2391b3d32b6bd01344097839da1d992a6c63253825
description: A common use case for grouping multiple fulfillment requests into one fulfillment request may involve a business process that requires all STB devices needing provisioning to be sent simultaneously to the provisioning system.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Grouping Multiple Fulfillment Requests into One Request

A common use case for grouping multiple fulfillment requests into one fulfillment request may involve a business process that requires all STB devices needing provisioning to be sent simultaneously to the provisioning system.

This use case builds on the use case described in the One to One pattern. Each STB will decompose into an RFS CPE. Based on the decomposition for that pattern, Order Management orchestration would have one swimlane for each FRL that corresponds to the RFS CPE, generating one callout per STB. To ensure the new requirement of grouping requests is met, group all the RFS CPE FRLs under the same FR.

To achieve this, define a grouping product in the Catalog named Device Inventory that has a parent-child relationship with the RFS CPE.

**Child relationship with the RFS CPE - Basic**

![A chart showing basic child relationships](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_multifr_a.png)

Apply the same treatment to the premium channels

**Child relationship with the RFS CPE - Premium**

![A chart showing premium child relationships.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_multifr_b.png)
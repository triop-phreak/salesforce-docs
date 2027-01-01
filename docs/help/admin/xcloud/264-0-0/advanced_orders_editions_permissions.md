---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0bc40ebf82b2b1d3655279a048620264d111ea158a5a583dcab6976490396ec
title: Editions and Permissions for Advanced Orders for Telesales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_editions_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba75ddd19d4ea79d9de05da58e2c15eba8d7d3416f2bd1c57590f5b35a30666d
description: Review the supported products, editions, and permissions for Advanced Orders for Telesales.
release: "264"
---
# Editions and Permissions for Advanced Orders for Telesales

Review the supported products, editions, and permissions for Advanced Orders for Telesales.

## User Interface

The Advanced Orders for Telesales feature is available in Lightning Experience.

## Editions

- Automotive Cloud: Enterprise, Unlimited, and Developer Editions
- Consumer Goods Cloud: Enterprise, Unlimited, and Developer Editions
- Manufacturing Cloud: Enterprise, Unlimited, and Developer Editions

## Required Permissions

To use Advanced Orders for Telesales, Salesforce admins and users need the Use Order Capture for Manufacturing, Automotive, or Consumer Goods user permission. Typically, a Salesforce admin assigns a permission set, which includes this user permission. Because this feature is included in multiple products, the products and licenses in your org determine which permission set is available.

 
| Permission Set | Available In These Products |
| --- | --- |
| Order Capture for Automotive | Automotive Cloud |
| Order Capture for Consumer Goods | Consumer Goods Cloud |
| Order Capture for Manufacturing | Manufacturing Cloud |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-advanced_orders-264-0-0-production-enus/ffd56517-9dac-48fc-8ff5-f8646ded748e/images/icon_note.png)

Note In addition to user permission sets, the MACZ Advanced Order org permission must be enabled in Setup to access Advanced Orders capabilities, including the Orders by Business Unit list view (MACZ: Manufacturing, Automotive, Consumer Goods, or Net Zero).

Don't see your product here? Contact your account executive for more information. Or look for a permission set that includes the user permission Use Order Capture for Manufacturing, Automotive, and Consumer Goods. To see what's included in a permission set, click View Summary on the permission set's detail page in Setup. Review your cloud's documentation, too.
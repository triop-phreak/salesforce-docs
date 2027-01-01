---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a1441c5ad7c75f741a0d39ebb97ca0b4001ed56869070734bd86b59f18ee4a0
title: Visit Record Type Routing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_visit_record_type_routing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_visit_record_type_routing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc2e9357abf4f11e3d6c35954cef0c63d84d0ff1aa5f23c8795b18e79c66231b
description: Reps can encounter several kinds of field activities — a healthcare professional (HCP) visit, a store check, an order — that call for different screens and steps. Map each Visit record type to the experience that fits it, so reps land in the right place without extra clicks or training.
products:
  - Life Sciences
release: "264"
---
# Visit Record Type Routing

Reps can encounter several kinds of field activities — a healthcare professional (HCP) visit, a store check, an order — that call for different screens and steps. Map each Visit record type to the experience that fits it, so reps land in the right place without extra clicks or training.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

With Visit Record Type Routing, define Visit record types for each of these activities and connect each one to the experience that fits it. A store check can open a store-check experience. An order-focused visit can open an order management experience. The standard HCP visit experience keeps working exactly as it does today, unchanged for teams that don't use the new routing.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important If you enable Visit Record Type Routing, you can't create Store Check visits in bulk.

Depending on how your teams are organized, map one record type to one experience or one record type to multiple experiences. The Admin Console validates each mapping when you save it, and blocks duplicate record type entries or conflicting experience mappings before they cause confusion for reps in the field. Every create, edit, and delete on a mapping is recorded with the user, timestamp, and details of the change, so you can audit configuration changes over time.

When a rep opens or creates a Visit, the record type on that Visit determines which experience opens. If the record type doesn't have a mapping, or if Visit Record Type Routing is turned off, the Visit opens the default HCP visit experience.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_example.png)

Example

Your Life Sciences Cloud org uses the standard HCP visit experience for detailing reps. You also want store check reps to see a simpler, checklist-driven experience. Create a Store Check record type, map it to the store check experience, and leave the HCP Visit record type unmapped so it keeps opening the default experience. Detailing reps see no change; store check reps now get a workflow built for their job.

## Considerations for Visit Routing

- Visit Record Type Routing is controlled by a setting your admin turns on or off.
- Turning it off returns all visits to the default HCP visit experience, regardless of any mappings that exist.
- Existing HCP visit workflows aren't affected when you turn on Visit Record Type Routing. Only record types you explicitly map open a different experience.
- Mappings apply on both the Salesforce web app and the mobile app.
- Field reps can access only the visits whose record types are accessible by their profiles. If a profile has access to record types mapped to different experiences, changing a visit's record type prevents editing the visit.

- **[Configure Visit Record Type Routing](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_configure_visit_record_type_routing.htm&release=264.0.0&type=5)**  
    Turn on Visit Record Type Routing and map a Visit record type to the experience your reps use for that activity, such as a store check or an order.
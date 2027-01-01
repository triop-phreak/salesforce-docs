---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1238881988e65ac4362f3296e1aee32255256a1df6efd97eeb3b1db228db634
title: How Business Hours Work in SLA Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sla_policy_business_hours.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sla_policy_business_hours.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96574e933389b55bb869d87b1de0e761f9b0ad563cac9bcfd53ebe0d1555fd8b
description: When a support record is linked to an entitlement, the record, its milestones, its SLA policy, and the entitlement itself can each use different business hours. Learn how Salesforce approaches business hours in these situations.
products:
  - Service Cloud
release: "264"
---
# How Business Hours Work in SLA Management

When a support record is linked to an entitlement, the record, its milestones, its SLA policy, and the entitlement itself can each use different business hours. Learn how Salesforce approaches business hours in these situations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

On records that include SLA policies, business hours are applied according to a hierarchy. Salesforce uses the business hours specified at the highest level.

![Entitlement management business hours hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/entitlements/Entitlements%20and%20Milestones_041425-01.png)

So a milestone’s business hours override the SLA policies' business hours, which override the case or work order’s business hours. If no business hours are set on the milestone, then the SLA policy's business hours are used. And if business hours aren’t specified on the milestone or the SLA policy, the case or work order business hours are used.

You can also set business hours on entitlements. If you create a record from an entitlement, it inherits the entitlement’s business hours. However, if the entitlement is part of an SLA policy, we recommend leaving the entitlement’s business hours field blank. Related records automatically use the SLA policy's business hours.

When you set or update business hours, follow these best practices.

- If you want to use the same SLA policy for records that have different business hours, set business hours at the SLA policy level. For example, suppose that you set the business hours on an SLA policy to weekdays from 9 to 5. If a customer requests evening and weekend updates to their case, you can create an “Update Customer” milestone with its own 24/7 business hours.
- If you want to use different business hours for different severity levels, set business hours at the milestone level. For example, if the severity level of a case increases, you need to contact the customer more frequently. You can create a “Last Touch” milestone that changes business hours according to severity level while the other milestones in the SLA policy remain unchanged.
- To change the business hours specified on an active SLA policy, follow these steps.
    
    1. Open the SLA policy for which you want to change the business hours.
    2. On the Update SLA policy page, edit business hours.
    3. Click **Save**.
- The new business hours are now updated in the original SLA policy and in the milestone timer.
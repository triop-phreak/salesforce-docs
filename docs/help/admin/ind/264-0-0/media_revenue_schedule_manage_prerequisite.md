---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e894b7f4d4812aee3366cdceaf5621ef7c337f34b538f2896f91e019bb4225fb
title: Prerequisites to Generate Revenue Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_manage_prerequisite.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_manage_prerequisite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f235f4b9a19f29497a58efb03d4a800e7a20e9e8b70d6fbc27eae7da920202d
description: Before sales managers and sales reps generate revenue schedules, they must make sure admins have completed the required set up and that opportunities and products for generating revenue schedules are correctly configured.
products:
  - Media
release: "264"
---
# Prerequisites to Generate Revenue Schedules

Before sales managers and sales reps generate revenue schedules, they must make sure admins have completed the required set up and that opportunities and products for generating revenue schedules are correctly configured.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Admin Prerequisites

Make sure that the admin has:

- Assigned the sales team the required permissions
- Configured revenue scheduling and opportunity teams
- Added object picklist values
- Activated flows for Revenue Schedules for Media
- Added the Revenue Schedule component to the Opportunity page layouts
- Created Ad Availability Configuration records to set default revenue schedule preferences

To learn about set up for Revenue Scheduling for Media, see [Set Up and Configure Revenue Schedules for Media](https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_setup.htm&release=264.0.0&type=5 "Set up the features that enable sales teams to create and manage revenue schedules for opportunities.").

## Sales Team Prerequisites

Before generating revenue schedules for an opportunity, make sure that revenue scheduling is enabled for all the products in the opportunity.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip Instead of enabling revenue scheduling for products individually, the sales team can request the admin to automate the process to enabling revenue scheduling for products. See [Revenue Scheduling Support for Products](https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_setup_product_boolean.htm&release=264.0.0&type=5 "Sales teams can only generate revenue schedules for products that have revenue scheduling enabled. If revenue scheduling isn't enabled for a product, sales teams can't generate revenue schedules for opportunities that consist of the product. To help sales teams save time, admins can automate the process of turning on revenue scheduling for new and existing products.").

## Things to Remember

You can regenerate revenue schedules for opportunities. If you regenerate the schedules, the existing schedules and opportunity product line item schedule actuals for all the opportunity products are deleted and can't be retrieved.
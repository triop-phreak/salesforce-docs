---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc8e5c1fea0e71cf5aa0c52cd97dd2bc3dc56f3cf242453168ba75452319bd5a
title: Milestone Billing Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_milestone_usecase.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_milestone_usecase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8c3c5f74b5c519ea2a63b128b3c5e26e3bf03cd4b95178cbae10c5149be6de3
description: Explore an example that shows how milestone billing ties invoices to project progress. Structured invoicing at key delivery points improves revenue accuracy, builds customer trust, and supports financial planning.
products:
  - Revenue Cloud
release: "264"
---
# Milestone Billing Example

Explore an example that shows how milestone billing ties invoices to project progress. Structured invoicing at key delivery points improves revenue accuracy, builds customer trust, and supports financial planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

ABC Corp has engaged TechBuild Solutions to design a customized software platform within 6 months. The project consists of four phases, each with clear deliverables and timelines. ABC Corp started billing for the order on January 1, 2025. To meet the billing requirements, TechBuild has adopted milestone-based billing, invoicing ABC Corp only after completing each milestone.

- Milestone 1 - Requirement Gathering and Planning: 25% of total project fee, invoiced after planning is completed. The date of this milestone completion isn’t known in advance.
- Milestone 2 - Design and Prototype: 20% of total project fee, invoiced after client approval of design. The date of this milestone completion isn’t known in advance.
- Milestone 3 - Development: 30% of total project fee, invoiced after delivery of the functional prototype. The date of this delivery is scheduled as 4 months after the billing schedule start date.
- Milestone 4 - Testing and Deployment: 20% of total project fee, invoiced after successful deployment and sign-off. The date of this milestone completion is 6 months after the billing schedule start date.
- The remaining 5% is billed when all the milestones are invoiced.

## Method 1: Create a Billing Treatment and Specify Billing Treatment Items for Each Milestone

You can edit the billing milestone plans for individual order products without impacting the billing treatment.

- Billing Treatment: Default Milestone Treatment
- Status: Draft
- Enable milestone billing: Selected

Then, create the billing treatment items for the billing treatment.

![Configure\_Milestone\_Billing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_milestone_usecase_configure.png)

After you activate the associated order, a billing milestone plan is automatically created and linked to the order product's billing schedule. To modify the created milestone plan, change its status from active to draft. You can then modify the Milestone Type, Milestone Commencement Trigger, Milestone Commencement Offset, Milestone Commencement Offset Unit, Percentage, Flat Amount, and Milestone accomplished fields on the milestone plan items. When the milestone plan is active, you can only update the Milestone accomplished field to mark the successful completion of an event.

## Method 2: Create a Billing Milestone Plan and Define Milestone Plan Items for the Order Product

The total price of the order product is US$10000, with each milestone amount calculated based on its percentage value. Using the same attributes that you used in method 1 to create billing treatment items, create the billing milestone plan items. After you create them, set the status of the billing milestone plan items to draft and save them. The milestone amount is automatically distributed based on the distribution method value.

- Requirement Gathering and Planning milestone amount: $2500
- Design and Prototype milestone amount: $2000
- Development milestone amount: $3000
- Testing and Deployment milestone amount: $2000

A fifth billing milestone plan item with the remainder of the 5% with milestone amount of $500 is automatically generated after you activate the associated billing milestone plan. The status of the billing milestone plan items is automatically changed to the Waiting for Milestone Accomplishment status.

![View\_Milestone\_Plan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_milestone_plan_usecase_view.png)

For example, the requirement gathering and planning milestone is finalized 2 months after the billing schedule start date. At this stage, the billing admin can manually mark the milestone as completed. When you save the milestone plan item, its status changes from Waiting for Milestone Accomplishment to Ready for Invoicing, and the milestone completion date is recorded. When the billing schedule is processed for invoicing, an invoice line is generated for the first milestone plan item, charging 25% of the total billable amount. At this point, the status of the milestone changes to Invoiced.

The remainder billing milestone plan item is always invoiced with the final milestone. If the final milestone is an event billing milestone plan item, the milestone type for the remainder line is updated to event.
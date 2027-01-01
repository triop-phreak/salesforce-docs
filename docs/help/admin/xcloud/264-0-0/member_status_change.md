---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8e564287c4c0e9e034e3ec5c4b9cdafad13d6505acce60dfcb3c1cddebeb5f7
title: Membership Change Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/member_status_change.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.member_status_change.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 917c2a04c05fe05ebcee5722fef20164929057d489db79a9bea75e4976ee4670
description: Create Loyalty Membership Lifecycle records to track membership change events. For example, you can track the duration and the validity of subscriptions or tiers that members have purchased.
products:
  - Loyalty Management
release: "264"
---
# Membership Change Tracking

Create Loyalty Membership Lifecycle records to track membership change events. For example, you can track the duration and the validity of subscriptions or tiers that members have purchased.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

The Membership Lifecycle related list is available on Loyalty Program Member records. Loyalty program managers or customer service representatives can manually create and update Loyalty Membership Lifecycle records to track membership change events. Loyalty program managers can also automate the process of creating and updating Loyalty Membership Lifecycle records by using the Create or Update Records action in a loyalty program process rule. Or, admins and developers can use flows or SOAP API to create or update Loyalty Membership Lifecycle records by using membership data that’s updated in external systems.

You can track these through a Loyalty Membership Lifecycle record:

- Type of the membership change event
- Status of the membership change event
- Duration of the membership change event
- Order used to track the member’s purchase
- ID of the membership change event from an external site

You can also categorize membership change events. After you decide your change event categories, admins can add them as picklist values for the Membership Type field in Object Manager. If your change events have statuses like upcoming or expired, admins can add the statuses as picklist values for the Membership Status field.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example A loyalty program wants to track two membership status change events. One event is a paid tier that members can purchase from the company’s website. The other event is a free subscription that the loyalty program offers to members who make purchases worth $1,000 in a quarter. In the first case, an integration is set up between the Salesforce org and the company’s website to create Loyalty Membership Lifecycle records whenever a member purchases a tier from the site. For the free subscription, a rule is created in an Accrual type loyalty program process. The rule checks if members have made purchases of over $1,000 in a quarter and creates a Loyalty Membership Lifecycle record for the members who match the criteria.
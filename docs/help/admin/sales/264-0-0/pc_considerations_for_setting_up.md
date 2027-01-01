---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a02383c12abd2bce1035e5c4d719ea6d41874797810fee45cdb14d86184f8d8
title: Considerations for Setting Up Prospecting Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pc_considerations_for_setting_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pc_considerations_for_setting_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee1347559069d016c7ed28f6a2a6b0f40f9fdfb2c56cc9d75b7d298f718f7ebd
description: If you’re a Salesforce admin, review considerations about Prospecting Center before setting up the product for your users.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Setting Up Prospecting Center

If you’re a Salesforce admin, review considerations about Prospecting Center before setting up the product for your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong>, <strong>Unlimited</strong> Editions, <strong>Agentforce 1 Edition</strong>, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Prospecting Center is scheduled for retirement in all Salesforce orgs as of April, 2026. For existing customers, Prospecting Center remains available till April 2027.

- Make sure that Unification rules for Account and Individual data model objects (DMOs) are defined.
- Prospecting Center supports up to 100 data segments defined in Salesforce Data Cloud Setup. If more than 100 segments are defined, Prospecting Center uses the first 100 in alphabetical order by segment name. You can select up to five segments at a time.
- If you have a consumption-based Data 360 plan, the usage of Prospecting Center contributes to your overall Data 360 credit usage under the Data Query service. Start your Prospecting Center configuration with Data 360 settings.
- Your org is eligible to use Prospecting Center only if you have fewer than 1 million combined accounts, contacts, leads, and opportunities.
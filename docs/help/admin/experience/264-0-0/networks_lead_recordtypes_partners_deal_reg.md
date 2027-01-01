---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4747e7eec4d602eac993a75f482e941d4a972f0ecd52100647d94c5fe8d35ff
title: Create Lead Record Types for Deal Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_lead_recordtypes_partners_deal_reg.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_lead_recordtypes_partners_deal_reg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7525cfaa7bf4f213cb3bbb88103a213b0965d1741741b0050465a70f37fa4122
description: Create a lead record type to track deals submitted by partners in Experience Cloud sites. Record types help you differentiate between sales leads and registered deals, assign page layouts for each profile for deal registration, and simplify reporting by lead record type.
products:
  - Experiences
release: "264"
---
# Create Lead Record Types for Deal Registration

Create a lead record type to track deals submitted by partners in Experience Cloud sites. Record types help you differentiate between sales leads and registered deals, assign page layouts for each profile for deal registration, and simplify reporting by lead record type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Creating a lead record type requires you to associate it with a [lead process](https://help.salesforce.com/s/articleView?id=experience.networks_lead_process_deal_reg.htm&release=264.0.0&type=5 "A process allows you to define or customize the stages in the sales process for leads or opportunities.") and allow you to specify [page layouts](https://help.salesforce.com/s/articleView?id=experience.networks_lead_page_layouts_partners_deal_reg.htm&release=264.0.0&type=5 "Use page layouts to control field visibility and behavior for different types of users and sales processes. There are likely fields on leads that you might not want to expose only to channel managers and not partners.") to be used with different profiles. Similarly, creating an opportunity record type requires you to provide a sales process and opportunity page layouts.

1. From Setup, enter Record Types in the Quick Find box, then select **Record Types** under Leads. To create an opportunity record, select **Record Types** under Opportunities.
2. Create a lead record type to track registered deals called **Registered Deal**. If you’re creating an opportunity record type, create one for registered deals as well.
3. Activate the record type and assign it to the appropriate partner and channel manager profiles for your site.
4. Assign page layouts for the partner and channel manager profiles.
5. If you haven’t already, edit the picklist values for the Lead Source field to include a value for registered deals.

If this is the first time you’re setting up a deal registration process for your company, consider converting existing leads to the generic sales lead record type. Using separate record types for standard leads versus registered deals simplifies the reporting process.
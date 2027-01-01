---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d8b6eaba401a5d23896cbafc156bf2b434aa1cca9d023015b9cbf641351b938
title: Create Lead Record Types for Lead Distribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_lead_recordtypes_partners.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_lead_recordtypes_partners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d84594136e0ac830c8993a6622791a58e3e061a68af26a6ebacf1d6391273330
description: Create a lead record to track sales leads that you pass to partner users. Record types help you differentiate between sales leads and registered deals, assign specific page layouts for different processes, and simplify reporting for each type of record.
products:
  - Experiences
release: "264"
---
# Create Lead Record Types for Lead Distribution

Create a lead record to track sales leads that you pass to partner users. Record types help you differentiate between sales leads and registered deals, assign specific page layouts for different processes, and simplify reporting for each type of record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Creating a lead record type requires a [lead process](https://help.salesforce.com/s/articleView?id=experience.networks_lead_process.htm&release=264.0.0&type=5 "A lead process allows you to define or customize status values or stages for leads.") and a [lead page layout](https://help.salesforce.com/s/articleView?id=experience.networks_lead_page_layouts_partners.htm&release=264.0.0&type=5 "Use page layouts to control field visibility and behavior for different types of users and sales processes. There are likely fields on the deal registration that the company may not wish to expose to partners.").

Lead distribution is used for managing outbound leads that your company passes to your partners. Deal registration, on the other hand, allows partners to submit leads early on so they can get ahead of their competition. Both channel managers and partner users see both lead record types, but channel managers typically require more visibility and control over the data. Define lead page layouts with both channel managers and partner users needs in mind. You can assign page layouts to profiles for each lead record type you create.

1. From Setup, enter Leads in the Quick Find box, then select **Record Types** under Leads.
2. Create a record type to track leads you pass to partners for lead distribution. Let’s call this **Sales Lead**.
    
    For deal registration, create a separate record type called **Deal Registration**.
3. Activate the record type and assign it to the appropriate partner and channel manager profiles for your site.
4. Assign page layouts for the partner and channel manager profiles.
5. Edit the picklist values for the Lead Source record type. Include values that let you track inbound leads from deal registration (from partners) separately from outbound sales leads (passed to partners).
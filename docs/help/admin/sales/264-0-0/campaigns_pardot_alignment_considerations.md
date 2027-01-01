---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 475a50111bc15b5431f51d8ecbfd896c0162af2b6a1155efc250118f941189ba
title: Considerations for Connecting Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_pardot_alignment_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_pardot_alignment_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21478b6eda3cfcd8c8baa8c4cf9384cf211c1097f25646697dcca158dd21990b
description: If you’re setting up Connected Campaigns in a business unit with existing campaigns, keep these considerations in mind.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Connecting Campaigns

If you’re setting up Connected Campaigns in a business unit with existing campaigns, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Account Engagement Editions with Salesforce <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Before You Start

- Create an equivalent Salesforce campaign for each Account Engagement campaign, including the default Account Engagement campaigns Website Tracking, Email Plug-In, and Salesforce Sync.
- Organize and dedupe existing Account Engagement campaigns.
- Create the Salesforce record types that you plan to use when syncing campaigns.

## Requirements

- Connected Campaigns requires a verified Salesforce connector, a Salesforce login, and an admin to enable the feature.
- For the best experience, don’t turn off Connected Campaigns after you turn it on.

## About Record Types

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

- To limit which counterpart campaigns are created in Account Engagement, use record types with Connected Campaigns. In the Connected Campaigns settings, you can deselect record types, if they aren’t needed.
- For best performance, use record types to sync only the campaigns that you expect to connect frequently. It takes time to load all the campaigns in the menu that you use to connect Salesforce campaigns—the fewer campaigns to choose from, the better.
- The Master record type is the default record type for new records. To avoid syncing unnecessary Salesforce campaigns, we recommend that you don’t choose this record type. Work with your Salesforce admin to create alternate record types.
- To connect more than one Account Engagement business unit to a single Salesforce org, create different campaign record types for each business unit.

## After You Connect Campaigns

- Salesforce copies marketing forms, marketing links, and list emails from Account Engagement campaigns to their connected Salesforce campaigns. This data counts against your company’s data storage limits.
- The Account Engagement campaign record becomes read-only, so always create campaigns from the Campaigns tab in Salesforce.
- When campaigns are connected, Salesforce replaces the values of these Account Engagement campaign fields, which can’t be undone.
    - Name
    - Archive Date (maps to End Date on Salesforce campaigns)
    - Cost
    - Created By
    - Updated By
    - Updated At
- Some actions associated with Account Engagement campaigns are removed. The Add Campaign and Connect to CRM Campaign actions no longer appear on the Account Engagement Campaigns tab, and the Account Engagement Campaigns recycling bin is no longer available.
- You can use only active campaigns in automations and completion actions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note To support Account Engagement features available within Sales, Salesforce added a user called B2BMA Integration User to all Salesforce customers who also have Account Engagement. This new user is read-only, doesn’t affect your Salesforce license usage, and can’t access or update data by default. If you choose to opt in to the new Account Engagement features available in Sales, this user enables campaign and engagement data to be shared and copied between the two systems.

#### See Also

- [Account Engagement Integration User](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_integration_user.htm&type=5&language=en_US)
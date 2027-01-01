---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 005e0f2211152f03469a0d461c23ba5b86b4cbbe4c6d058a527207975c9f34d2
title: Set Up Real-Time Offer Management with Salesforce Go
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/rtom_salesforce_go.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.rtom_salesforce_go.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d316e908229da95ecc5032189207fdc97065cf1ea44db759af8d5429dbb6946
description: Salesforce Go provides preconfigured feature sets and features to quickly configure Real-Time Offer Management capabilities, including Data Cloud, permission sets, and Offer Treatment metadata.
products:
  - Marketing
release: "264"
---
# Set Up Real-Time Offer Management with Salesforce Go

Salesforce Go provides preconfigured feature sets and features to quickly configure Real-Time Offer Management capabilities, including Data Cloud, permission sets, and Offer Treatment metadata.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

Use the Drive Sales and Engagement with Promotions and Offers feature set to streamline the setup of promotions and offers.

To set up promotions, use Salesforce Go to turn on Global Promotions Management, Context Definitions, and Promotion Evaluation. Create an extended context definition and a rule library so your marketing managers can define promotion eligibility criteria and rules.

To set up offers, use Salesforce Go to turn on Offer Management, which also creates record types and page layouts for your offer channels. Then, complete these required steps:

- **Set Up Offer Channels:** Create the record types and page layouts needed for each offer engagement channel, such as email, SMS, push notification, and website, that determines the fields visible in the offer treatment designer.
- **Map Offer Treatment Page Layouts to Profiles:** Assign the page layout that each user profile sees for every Offer Treatment record type.
- **Set Up Data 360, Data Streams, and Data Graphs:** Enable Data 360 for your org and assign the permission sets needed to use it. This step includes three subtasks:
    - **Manage User Access:** Assign the Data Cloud Admin Architect permission set to admins. To use personalization, also assign the Personalization Admin permission set.
    - **Turn On Data 360:** Provisions Data 360 for your org. The status updates to confirm when provisioning is complete.
    - **Install Global Promotions Management Data Kit (Optional):** Deploy the data kit to enable promotions and offers data streams in your Data Cloud data space.
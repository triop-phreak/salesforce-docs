---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82f5ca89ad216ce4485dd2d5bf95f65c09a38d86ad681575921d4c8f2410f3f8
title: Recommended Page Customization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_page_layouts_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_page_layouts_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7eba52c47f318723f0e817f8e8406a1585e8d70ec161c7ce7cf0a8d5a8dfb364
description: To help marketers find related information on frequently used pages, add components to Lightning record pages in the Marketing app. A Salesforce or marketing admin can access the Lightning App Builder from the Setup menu on any record page or from the Object Manager.
products:
  - Marketing
release: "264"
---
# Recommended Page Customization

To help marketers find related information on frequently used pages, add components to Lightning record pages in the Marketing app. A Salesforce or marketing admin can access the Lightning App Builder from the Setup menu on any record page or from the Object Manager.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

For more information, see [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US).

  
| Lightning Component | Description | Available on… |
| --- | --- | --- |
| Privacy Consent Status | A list of subscriptions and consent values | Leads, Contacts, and Person Accounts records |
| Data 360 Profile Engagement | A table of engagement metrics from automations and messaging channels | Lead and Contact records |
| Data 360 Profile Insights | A numerical score that indicates someone’s level of engagement | Lead and Contact records |

## Data 360 Profile Engagement Settings

To configure the engagement component, select these values for each field.

- Match On: Lead ID or Contact ID (or a custom field that stores the Unified Individual ID)
- Data Space: default
- Unified Individual DMO: Unified Individual
- Unified Individual Link: Unified Link Individual

Lastly, select one or more Engagement DMOs. Flow Runs are related to campaigns, and Messaging Engagement refers to SMS messaging.

## Data 360 Profile Insights Settings

Configure this component for each score that you want to show: Marketing Engagement Score, Marketing Fit Score, and Overall Marketing Score. Select these values for each component.

- Match On: Lead ID or Contact ID (or a custom field that stores the Unified Individual ID)
- Data Space: default
- Unified Individual DMO: Unified Individual
- Unified Individual Link: Unified Link Individual
- Calculated Insight: Marketing Engagement Score OR Marketing Fit Score OR Overall Marketing Score

For the Measure field, use the value for the calculated insight you selected.

- Marketing Engagement Score: Engagement\_\_Score\_\_c
- Marketing Fit Score: Fit\_Score\_\_c
- Overall Marketing Score: People\_Score\_\_c
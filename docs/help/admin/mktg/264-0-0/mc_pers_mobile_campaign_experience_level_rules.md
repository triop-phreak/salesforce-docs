---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fc1277c87d95fb9bbef7b79163df08b2fc7857162885c4f5c32eb1572670eb4
title: Mobile Experience-Level Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mobile_campaign_experience_level_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mobile_campaign_experience_level_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddabad5580a4072f7c69e7e087e1414a159aec747d9b0814e270ec70434dac57
description: For all types of mobile campaigns, if you set experience-level rules, each experience needs a qualifying rule. Mobile app users who qualify for the campaign see the first experience in the list for which they qualify. If you set a control percentage, it applies only to users who have qualified for the experience.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Mobile Experience-Level Rules

For all types of mobile campaigns, if you set experience-level rules, each experience needs a qualifying rule. Mobile app users who qualify for the campaign see the first experience in the list for which they qualify. If you set a control percentage, it applies only to users who have qualified for the experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium Edition</td></tr></tbody></table>

## Target Users

Define who sees an experience based on one or more segments.

Select specific segments a mobile app user does or doesn’t belong to. If you include multiple segments, Personalization handles them using AND logic.

## Target Pages

For Mobile In-App and Mobile Push campaigns, you can choose which action should trigger the experience.

 
| Item | Description |
| --- | --- |
| With Action | Show after viewer completes a specific action. If you include multiple actions, they will be considered with OR logic. |
| With Item Action | Show after article or item views, purchases, and other visitor behaviors. If you include multiple item actions, they will be considered with OR logic. |
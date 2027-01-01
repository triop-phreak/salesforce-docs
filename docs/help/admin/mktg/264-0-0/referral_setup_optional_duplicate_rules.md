---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c91f78f015f87ac92367be1c1af410333095faeb44660168fc23e927d801dc45
title: Matching Rules and Duplicate Rules for Contacts and Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_optional_duplicate_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_optional_duplicate_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b54776cd646c89700d301b8c3805af77545684ee81eb90d84aede50302d53970
description: When you run a referral program, customers and their referred friends often try to sign up with the brand more than one time. When a new customer signs up with the brand and joins a referral promotion, a Contact record is created for the customer. Each time a referred friend signs up with the brand, a Contact record and a Person Account record is created for the friend. Create duplicate rules and matching rules to avoid creating duplicate contacts and person accounts for customers and their referred friends if they try to sign up more than one time.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Matching Rules and Duplicate Rules for Contacts and Person Accounts

When you run a referral program, customers and their referred friends often try to sign up with the brand more than one time. When a new customer signs up with the brand and joins a referral promotion, a Contact record is created for the customer. Each time a referred friend signs up with the brand, a Contact record and a Person Account record is created for the friend. Create duplicate rules and matching rules to avoid creating duplicate contacts and person accounts for customers and their referred friends if they try to sign up more than one time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Duplicate Rule and Matching Rule Configuration

In the Referral Marketing org, create two matching rules for Contact and Person Account. In the criteria for both matching rules, select Email as the field and Exact as the match method. After you create the matching rules, create two duplicate rules for Contact and Person Account. Relate the duplicate rules to their corresponding matching rules. The duplicate rules and their corresponding matching rules together prevent customers and their friends from signing up with the brand multiple times by using the same email address.

You can also add actions and alert text that informs the person who is trying to sign up that they already have a contact with the brand.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip If your brand wants to run additional checks before creating Contact and Person Account records, you can add the checks in the matching rules and duplicate rules.

## Matching Rule and Duplicate Rule Use

Here’s how Referral Marketing automatically uses the matching rules and the duplicate rules that you create:

- The Refer A Friend widget and the Advocate Enrollment Business API check whether a customer is trying to sign up with the brand when they already have a contact.
- The Referral Event Business API and the Referral Event action check whether:
    - An advocate is trying to refer the same friend multiple times
    - A referred friend with a Contact record and a Person Account record is trying to sign up with the brand multiple times

#### See Also

- [_Salesforce Help_: Matching Rules](https://help.salesforce.com/s/articleView?id=sales.matching_rule_map_of_reference.htm&language=en_US)
- [_Salesforce Help_: Duplicate Rules](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_map_of_reference.htm&language=en_US)
- [_Salesforce Help_: Advocate Enrollment](https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_enrollment.htm&language=en_US)
- [_Salesforce Help_: Referral Activity Tracking](https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_activities.htm&language=en_US)
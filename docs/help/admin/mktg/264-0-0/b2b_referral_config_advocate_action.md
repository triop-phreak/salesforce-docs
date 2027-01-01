---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6b88de6cf9e96557931929b14d713a3aee9b9d9713215541d56e0b575cab306
title: Enroll Advocate in B2B Referral Promotion Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/b2b_referral_config_advocate_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_config_advocate_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fae727235dbb6673402540aac4bfa534368db00503092f923e36ce399a46b99
description: Use the Enroll Advocate in B2B Referral Promotion Enrollment action to enroll business account as an advocate if B2B referral promotions. Integrate the action with external system or site where partners can join the referral promotion.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Enroll Advocate in B2B Referral Promotion Action

Use the Enroll Advocate in B2B Referral Promotion Enrollment action to enroll business account as an advocate if B2B referral promotions. Integrate the action with external system or site where partners can join the referral promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong>&nbsp;Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login. <a href="https://help.salesforce.com/s/articleView?id=sales.b2b_referral_prm.htm&amp;language=en_US" target="_blank">Learn more about Referral Marketing with Partner Ecosystem management.</a></td></tr></tbody></table>

## Learn About the Enroll Advocate in B2B Referral Promotion Action

To learn about the Enroll Advocate in B2B Referral Promotion Action's resource, request body, and response body, see Referral Advocate Enrollments in the Referral Marketing Developer Guide.

## Enroll Existing Referral Program Advocates

To enroll an advocate of your referral program in a promotion, run the action with the membership number of the advocate. The advocate’s membership number is stored in the Membership Number field on the advocate’s Loyalty Program Member record.

## Enroll Existing Partners

To enroll an partner who isn’t an advocate of your referral program in a promotion, run the action with the ID of the partner's account record.
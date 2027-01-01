---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 323ad6130e324fe96272ad1d9d4a74380e2b461b7bba12207a4390feda37aeec
title: Advocate Enrollment by Using Business API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_program_config_enrollment_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_enrollment_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 680d5505587428df97baaeec023818be01f3deda665b8267fcc7d0dba9744bac
description: Use the Referral Advocate Enrollments Business API to enroll existing and new customers in referral promotions. Integrate the API with any site or external system where customers can join the referral promotion. For example, you can integrate the API with your brand’s ecommerce site or POS system.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Advocate Enrollment by Using Business API

Use the Referral Advocate Enrollments Business API to enroll existing and new customers in referral promotions. Integrate the API with any site or external system where customers can join the referral promotion. For example, you can integrate the API with your brand’s ecommerce site or POS system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Learn About the Advocate Enrollment Business API

To learn about the Advocate Enrollment Business API’s resource, request body, and response body, see [Referral Advocate Enrollments](https://developer.salesforce.com/docs/atlas.en-us.referral_marketing.meta/referral_marketing/connect_resources_enroll_referral_member.htm) in the Referral Marketing Developer Guide.

## Enroll Existing Referral Program Advocates

To enroll an advocate of your referral program in a promotion, run the API with the membership number of the advocate. The advocate’s membership number is stored in the Membership Number field on the advocate’s Loyalty Program Member record.

## Enroll Existing Customers

To enroll an existing customer who isn’t an advocate of your referral program in a promotion, run the API with the ID of the customer’s contact record.

## Enroll New Customers

To enroll a person who hasn’t signed up with the brand and who doesn’t have a contact record in the org, run the API with the person’s contact details.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip For new customers who are joining as advocates, you can also specify a unique membership number. Use the membershipNumber field in the API request body to specify a unique membership number that you want to provide to the advocate or that the advocate has specified. If you don’t specify a membership number, an eight-character membership number is automatically generated for the advocate.
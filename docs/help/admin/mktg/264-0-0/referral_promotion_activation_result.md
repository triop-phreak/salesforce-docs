---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86d05f5b7a3bd656e61ece8e9d980d603a8520a32983f3e84a352edddd51d78b
title: What Happens After a Promotion is Activated
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_promotion_activation_result.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_activation_result.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66eb57f60f690c890ece80cf80e81f7bfeee84931a31d36cf50040892b5b42c3
description: After a promotion is activated, journeys are created for each stage of the promotion in the Marketing Cloud Engagement business unit associated with the promotion. Advocates who belong to the promotion's referral program and belong to the promotion's target audience can join the promotion and refer their friends from the promotion's start date. Referred friends can also start to engage with the brand for the first time by using the advocate's referral link or code.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# What Happens After a Promotion is Activated

After a promotion is activated, journeys are created for each stage of the promotion in the Marketing Cloud Engagement business unit associated with the promotion. Advocates who belong to the promotion's referral program and belong to the promotion's target audience can join the promotion and refer their friends from the promotion's start date. Referred friends can also start to engage with the brand for the first time by using the advocate's referral link or code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement</td></tr></tbody></table>

- **[Marketing Cloud Engagement Journeys](https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_activation_result_journey.htm&release=264.0.0&type=5)**  
    Referral Marketing uses journeys in Marketing Cloud Engagement to send messages to advocates and their referred friends as they progress along the promotion stages. A promotion's journeys are created in the Engagement business unit that's associated with the promotion.
- **[Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_activation_result_outbound.htm&release=264.0.0&type=5)**  
    When you activate a promotion, campaigns and flows work together to distribute content. Each campaign you create comes with a preconfigured flow to get you started. A flow executes the campaign and automates content distribution. You can set an event in the flow that automatically sends the communication when the event is triggered.
- **[Salesforce Email Or External Email Services](https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_activation_result_sf_email.htm&release=264.0.0&type=5)**  
    When you activate the promotion, Salesforce Email or the external email services use a flow builder or Apex based logic to leverage the business APIs, invocable actions or process rules to distribute content.
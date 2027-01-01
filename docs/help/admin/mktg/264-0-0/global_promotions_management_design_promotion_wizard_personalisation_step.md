---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 170a7e1f43824be0574b2a8926af8cf92d6c2b1824e296364e409520daa71ea2
title: Select Personalization Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_wizard_personalisation_step.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_personalisation_step.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad7f06f87c5e3e5166d835257d8600c8ba8e223f082e759880d0f98366e3e4f2
description: On the Select Personalization Configuration step of the Quick Promotion wizard, marketing managers choose which values to personalize and select the predictive AI source that generates the values.
products:
  - Marketing
release: "264"
---
# Select Personalization Configuration

On the Select Personalization Configuration step of the Quick Promotion wizard, marketing managers choose which values to personalize and select the predictive AI source that generates the values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Real-Time Offer Management. Additionally, you need Data Cloud and Salesforce Personalization.</td></tr></tbody></table>

This step is available only when a marketing manager selects **New Personalized Promotion** from the Promotion Console tab. An admin must turn on personalized values for promotion rules before marketing managers can select this option. See [Turn On Global Promotions Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_enable.htm&type=5&language=en_US).

![Select Personalization Configuration step of the Quick Promotion wizard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_wizard_personalisation_configuration.png)

## Personalization Scope

Select the promotion elements that you want to personalize based on customer behavior. Currently, **Targets Only** is the only available scope. With this option, a rule's qualification amount or quantity is personalized for each customer, but the promotion's rewards stay fixed for all customers.

## Personalization Source

Select the source that's used to generate each customer's personalized target:

- **Predictive AI Model**—For Loyalty Promotions, use predictive AI models in Salesforce to generate personalized targets.
- **External Model**—Import target values for customers from your external model.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_important.png)

Important Regardless of the personalization source that you select, for global promotions management use case, the marketing manager must manually enter the personalized target value on the promotion's Promotion Party Usage record.

## Promotion Period

Specify when customers can apply the promotion. The available options depend on the selected Personalization Source. For Predictive AI Model in Salesforce, Salesforce supports specific promotion periods like date, week, or month. For External Model, specify when the promotion starts and ends.
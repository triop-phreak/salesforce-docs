---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c537857d5aa410a560e649a416a053f38940c56fd40de5e2a911d7c0dfac3c2e
title: How Personalized Promotions Work in Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_learn_about_personalized_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_learn_about_personalized_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6791b7bb72c022c8b34f5a789da0d882eb171620c6440b4d944a44710a13ac82
description: Personalized Promotions replace a single fixed target with individualized Easy, Moderate, and Hard targets for each of your program members. Sourced from a predictive AI model or an external model, personalized targets determine how members enroll in, qualify for, and earn rewards from a promotion.
products:
  - Loyalty Management
release: "264"
---
# How Personalized Promotions Work in Loyalty Management

Personalized Promotions replace a single fixed target with individualized Easy, Moderate, and Hard targets for each of your program members. Sourced from a predictive AI model or an external model, personalized targets determine how members enroll in, qualify for, and earn rewards from a promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## What are Personalized Targets

A standard promotion rule applies one hardcoded target to every loyalty program member. For example, a rule awards 500 points to any member who spends $100. For highly engaged, longtime members, that target is too easy to be meaningful, while for newer or less active members, the same target can be out of reach.

Personalized Promotions replace the single, hardcoded target with personalized targets. Based on your promotion type and requirements, you can generate and use one personalized target or up to three incremental targets–Easy, Moderate, and Hard–for each member. For example, for a customer with a $50 average historical spend, the model generates easy, moderate, and hard targets of $60, $75, and $90. For a $100 spender, it generates targets of $120, $150, and $180.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

You can use these personalized values in promotion templates such as the Engagement Trail template in Single Activity Mode. For example, two members are enrolled in the same promotion, which offers these rewards at each target level:

- Easy: Get 500 bonus points at the easy target.
- Moderate: Get 1,000 additional bonus points at the moderate target.
- Hard: Get 1,500 additional bonus points at the hard target.

For the $50 spender, the targets are $60, $75, and $90. For the $100 spender, they're $120, $150, and $180. Both members earn the same rewards, just at different, personalized spend amounts. If either member reaches the hard target in a single transaction, they earn all three rewards, for a total of 3,000 bonus points.

## How to Set Personalized Targets

Here are the ways to source personalized targets:

- Predictive AI Model: Use Scoring Framework in Salesforce to train a model on your loyalty program's transaction history and customer attributes, such as tenure. Then, generate predictions and write them to a data model object (DMO). When a customer enrolls in a promotion, the data in the DMO is copied to the promotion party usage record, which is used to track member targets and progress.
- External Model: Import data from an external model into Promotion Party Usage records. See [Turn On Global Promotions Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_enable.htm&type=5&language=en_US).

## Supported Promotion Templates

 
| Promotion Template | Supported Personalization Sources |
| --- | --- |
| The Engagement Trail template with Single Activity Mode enabled | Predictive AI Model, External Model |
| Pricing Templates | External Model only |

## Promotion Enrollment: How Personalized Targets are Used

Based on the personalization source, Loyalty Management uses Promotion Party Usage records or data model objects to get personalized values during enrollment.

- Predictive AI Model: A member can enroll in a promotion only if the output data model object contains the personalized values for the member and the promotion. See [Enrollment Behavior for Predictive AI Model Promotions](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_enrollment_behavior_predictive_ai_model.htm&release=264.0.0&type=5 "When a member enrolls, Salesforce copies predicted target values from the output data model object to the member's Promotion Party Usage record. Enrollment fails if no prediction record exists, and target values are locked after the member enrolls.").
- External Model: A member can enroll in a promotion only if the promotion party usage record is created and contains the personalized values.

See [Enroll for Promotions](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_enroll_ln_promotion.htm) and [Enroll in Promotion Process Template](https://help.salesforce.com/s/articleView?id=xcloud.bapi_container_enroll_in_promotions_process_template.htm&type=5&language=en_US).

## Promotion Eligibility: How Personalized Targets are Used

The personalized source determines how Loyalty Management checks promotion eligibility. In addition to the existing checks, the Eligible Promotions List (POST) API evaluates eligibility based on the availability of personalized values promotion party usage records.

- Predictive AI Model: No additional checks are performed to determine eligibility.
- External Model: A member is eligible for a personalized pricing promotion only if personalized targets are populated in the Promotion Party Usage record.

To learn about the API and other checks, see [Eligible Promotions API](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_run_pricing_eligible_api.htm&type=5&language=en_US).

## Promotion Processing: How Personalized Targets are Used

When Loyalty Management applies a promotion's reward to a member, it uses the promotion's configuration and the member's personalized targets stored in the Promotion Party Usage records to calculate the reward. For example, the Transaction Journals Execution API uses personalized targets when it processes a member's transaction.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0336dfeee7e5df0587d4c5d13af39276283a7fbb618ea902911102b9dce2c689
title: How Potential to Become a Major Donor Predictions Work in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_potential_to_become_a_major_donor_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_potential_to_become_a_major_donor_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78e9f79799c40f7da581a18f843afb8cdcd3cb55a38dc29c2e4dc98003815c1b
description: This prediction scores each donor's likelihood of making a major gift, based on your organization's giving, wealth, and engagement data.
products:
  - Education Cloud
release: "264"
---
# How Potential to Become a Major Donor Predictions Work in Education

This prediction scores each donor's likelihood of making a major gift, based on your organization's giving, wealth, and engagement data.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in **Enterprise**, **Unlimited**, **Developer** and **Agentforce 1** editions with the Agentforce for Nonprofit add-on license where Fundraising and Data 360 are enabled. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note

Fundraising Predictions is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## What Is Predicted?

Potential to Become a Major Donor answers a single question for every donor: how likely is this person to make a major gift? The model is a binary classification model, so each donor receives a likelihood score that you use to rank and prioritize your portfolio.

You define what "major" means for your organization during setup, so the prediction reflects your giving levels rather than a generic benchmark. Major gifts officers use the score to:

- Decide where to spend their limited relationship-building time.
- Qualify a cold or inherited portfolio quickly.
- Judge whether a donor is ready to move from cultivation toward solicitation.

The prediction scores potential, not certainty. The score identifies donors who resemble your organization's past major donors. With this information, your team can investigate and act. The prediction complements the judgment of an experienced fundraiser rather than replacing it.

## What the Model Predicts (Prediction Criteria)

The model learns from your donors who meet your major gift threshold. During setup, you configure two things that define that target.

- Major gift threshold — The minimum gift amount that qualifies a donor as a major donor at your organization. The amount is in your organization's default currency.
- Gift roll-up period — The time period (12-months) over which gift transactions are summed to meet the threshold.

For example, you set the threshold to $10,000 and the roll-up period to 12 months. Any donor whose paid gift transactions total $10,000 or more within a 12-month period counts as a major donor for training. The criteria are based on the current amount of paid gift transactions.

## What Powers the Prediction (Input Variables)

Input variables, also called predictive features, are the donor data points the model weighs to produce a score. The Major Donor template comes with a curated set of input variables drawn from your fundraising data, and you choose which to include during setup.

Input variables span several categories:

- Giving history, such as total gift amount, total gift count, highest gift amount, days since last gift, and giving velocity. Giving velocity captures whether a donor's giving trends up or down.
- Wealth and philanthropic capacity, such as assessed income, wealth amount, real estate and stock value, and giving to other nonprofits. This data comes from philanthropic assessment records.
- Engagement and relationships, such as campaign responses, event attendance, interactions, and soft-credit influence.

A model can use up to 49 input variables. Some variables draw on sensitive data, such as wealth and demographic fields. Review the variables against your organization's ethics and privacy standards before including them.

## How the Score Is Produced

The Major Donor template packages the data pipeline and model structure so you can train a model on your own data without data science expertise. When you set up the prediction, your gift, wealth, and engagement data streams into Data 360 and maps to data model objects (DMOs). A batch data transform joins, filters, and groups that data into a training-ready dataset at the donor level. AI Models trains the model, and an inference job scores your donors and writes the results to new DMOs. The results include top predictors and an "as of" timestamp.

Because the model trains only on your organization's data, no data is aggregated across customers. To learn more about the platform, see [Einstein Predictive AI](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive.htm&type=5&language=en_US) and [AI Predictive Templates in Einstein Studio](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_use_ai_models.htm&type=5&language=en_US).

- **[Set Up Potential to Become a Major Donor Predictions in Education](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_set_up_major_donor_predictions.htm&release=264.0.0&type=5)**  
    Set up the Potential to Become a Major Donor prediction to discover the donors who are most likely to give a major gift. Identifying potential major gift donors helps gifts officers focus their limited time on the right prospects and grow your major gifts pipeline.
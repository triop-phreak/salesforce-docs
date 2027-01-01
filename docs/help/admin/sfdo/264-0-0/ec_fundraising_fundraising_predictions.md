---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 195ad8e747c604350ab253551ec6f43c539fd7b15433a616b91dfffb16067f40
title: Fundraising Predictions in Education (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_fundraising_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_fundraising_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da77de26a231f7ba2f69791de7030d2395a221851febbbe19223ef61671860b2
description: Use AI to spot donors who are ready to make a major gift. With this information, fundraisers can prioritize outreach where it matters most.
products:
  - Education Cloud
release: "264"
---
# Fundraising Predictions in Education (Pilot)

Use AI to spot donors who are ready to make a major gift. With this information, fundraisers can prioritize outreach where it matters most.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in **Enterprise**, **Unlimited**, **Developer** and **Agentforce 1** editions with the Agentforce for Nonprofit add-on license where Fundraising and Data 360 are enabled. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note

Fundraising Predictions is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Why Use Fundraising Predictions

Fundraising teams are often serving more people with fewer resources, and the donors most worth their time are buried in the database. Fundraising Predictions automatically brings those donors to your attention, so your team can shift from reactive to proactive fundraising.

Predictions help your organization:

- Prioritize the right relationships. Major gifts officers can focus their limited capacity on donors with real potential instead of guessing from spreadsheets and gut instinct.
- Personalize outreach at scale. Fundraisers make the right ask at the right time because each donor's score reflects that donor's own history and capacity.
- Plan with confidence. Leaders can set realistic revenue goals grounded in donor data, not intuition.

Each prediction is a score for a single donor, generated from your organization's own data. The model learns from your data, so the results accurately reflect how your donors behave.

## The Prediction Templates

Fundraising Predictions includes a predictive model template.

- **Potential to Become a Major Donor (Pilot):** Predicts how likely a donor is to give a major gift, by using a gift threshold and a 12-month time frame (or a single gift transaction) that you define for your organization. Use it to find prospects for your major gifts pipeline. See [How Potential to Become a Major Donor Predictions Work](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_potential_to_become_a_major_donor_predictions.htm&release=264.0.0&type=5 "This prediction scores each donor's likelihood of making a major gift, based on your organization's giving, wealth, and engagement data.").

The template is a binary classification model: each donor receives a likelihood score and a set of top predictors that explain the score. You train each model on your own data. Data isn’t aggregated across customers.

## How Predictions Are Built

Fundraising Predictions run on AI Models, formerly Einstein Studio Model Builder, predictive templates in Data 360. Each template packages the data pipeline and model structure to install it, connect your data, and train a model without data science expertise.

At a high level, your fundraising data flows into Data 360 which maps the data to data model objects (DMOs). A batch data transform shapes it into a training-ready dataset at the donor level. AI Models trains a model, and writes the prediction scores to new DMOs where fundraisers can act on them.

To learn more about the underlying platform, see these topics.

- [Salesforce AI Models](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_license_perms.htm&type=5&language=en_US)
- [Einstein Predictive AI](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive.htm&type=5&language=en_US)
- [AI Predictive Templates in Einstein Studio](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_use_ai_models.htm&type=5&language=en_US)

## Prerequisites to Get Started

Set up Fundraising Predictions after your Data 360 foundation is in place. Before you install a template, confirm these prerequisites.

- Set up Data 360 in Salesforce, with the Fundraising data kit and the required data model objects installed.
- Assign the necessary permissions. Give the admin who sets up and trains models the Data 360 Architect, AI Accelerator User, and Fundraising Access permission sets. Give a fundraiser who views scores the Data 360 User, AI Accelerator User, and Fundraising Access permission sets. For details, see [Assign Admin and User Permission Sets](https://help.salesforce.com/s/articleView?id=ind.assign_admin_and_user_permission_sets.htm&type=5&language=en_US).
- Make sure your fundraising data is reasonably complete. Predictions are only as good as the data behind them. Gift history, wealth or philanthropic assessments, and engagement data all improve accuracy.

## Where Predictions Appear

After the model finishes training, prediction scores are available through:

- The [AI Accelerator card](https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_add_ai_accelerator_card_to_record_pages.htm&language=en_US) web component shows the score and top predictors on a Person Account record page.
- Prediction data model objects (DMOs) store the scores in a readily usable format, along with an "as of" timestamp, so you can build reports and dashboards by using Data 360.

Use these scores to identify high-potential donors and prioritize outreach. For how to read a score and its top predictors, see [Interpret Fundraising Prediction Scores and Top Predictors](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_interpret_prediction_scores.htm&release=264.0.0&type=5 "Read a donor's fundraising prediction score and the top predictors behind it, so you know who to prioritize and why.").

Scores are overwritten each time the model runs, so the DMO holds the current score rather than a history.

- **[How Potential to Become a Major Donor Predictions Work in Education](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_potential_to_become_a_major_donor_predictions.htm&release=264.0.0&type=5)**  
    This prediction scores each donor's likelihood of making a major gift, based on your organization's giving, wealth, and engagement data.
- **[Interpret Fundraising Prediction Scores and Top Predictors](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_interpret_prediction_scores.htm&release=264.0.0&type=5)**  
    Read a donor's fundraising prediction score and the top predictors behind it, so you know who to prioritize and why.
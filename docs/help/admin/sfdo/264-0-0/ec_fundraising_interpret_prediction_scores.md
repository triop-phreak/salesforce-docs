---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be019dd813a7edab3ffac68a45be4729dc57d29d2c2e1af67727d51eb61641ce
title: Interpret Fundraising Prediction Scores and Top Predictors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_interpret_prediction_scores.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_interpret_prediction_scores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d83f660a9202c4125b5be2359c6f2f8be8dab68c5f067fcdb951fd1a6d8d3a2e
description: Read a donor's fundraising prediction score and the top predictors behind it, so you know who to prioritize and why.
products:
  - Education Cloud
release: "264"
---
# Interpret Fundraising Prediction Scores and Top Predictors

Read a donor's fundraising prediction score and the top predictors behind it, so you know who to prioritize and why.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in **Enterprise**, **Unlimited**, **Developer** and **Agentforce 1** editions with the Agentforce for Nonprofit add-on license where Fundraising and Data 360 are enabled. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note

Fundraising Predictions is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Find a Donor's Score

Each fundraising prediction gives a donor a likelihood score. The Potential to Become a Major Donor Prediction scores how likely a donor is to make a major gift. To view scores, you need the Data 360 User and Fundraising Access permission sets. Your admin makes the score available in one or more places, so check wherever your team works.

- Open a donor's Person Account record and find the AI Accelerator card web component, which shows the current score.
- A report or dashboard in Data 360 that’s based on the Prediction DMO.

## What the Score Means

A higher score means a stronger match to the pattern that the model learned from your data. A score guides your focus rather than guaranteeing an outcome. Apply your own knowledge of the relationship.

 
| Prediction | What a high score means |
| --- | --- |
| Potential to Become a Major Donor | The donor closely resembles your organization's past major donors, based on giving, wealth, and engagement data. Treat a high score as a strong match to prioritize, not a guarantee. |

## Read the Top Predictors

Along with the score, the prediction shows top predictors: the data points that most influenced this donor's score. Top predictors tell you why a donor scored the way they did. That helps you build trust in the score and decide how to approach the donor.

Top predictors are grouped by their effect: factors that increased the score and factors that decreased it. The specific factors depend on the prediction. For a Potential to Become a Major Donor Prediction:

- Factors that raise the score include a high assessed wealth amount, a rising giving trend, or a large highest-ever gift.
- Factors that lower the score include few recent gifts or limited engagement.

For example, a major donor prediction can score high because of strong wealth indicators and an upward giving trend. The score tells you that the capacity is there and perhaps the timing is right.

Top predictors describe influence, not instructions. They explain the score rather than tell you exactly what to do next.

## Check How Fresh the Score Is

Each score includes an "as of" timestamp to show when the model last updated. Check the timestamp on the Data Model Object (DMO) before you act, so you know that the signal is current. If a donor's situation changed recently, such as a new major gift, the score doesn’t reflect it yet. The next model run picks up the change. To change the scoring frequency, update the schedule for the [Batch Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_schedule.htm&language=en_US).

Scores are overwritten each time the model runs, so you see the current score rather than a history of past scores.
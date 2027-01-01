---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09a9ec16f3df1e442a6ab1ce129227674649393e15e232ab55c82b797ba02248
title: Considerations for Setting Up Einstein Prediction Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_prediction_builder_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2c1c946d00b2f009f0c7d280368388450c093051352636173a67fa49c40a09e
description: Before you start building predictions, here are a few things to keep in mind.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Setting Up Einstein Prediction Builder

Before you start building predictions, here are a few things to keep in mind.

## Supported Data Types

Einstein Prediction Builder can make predictions for these types of fields.

- Checkbox
- Specially-constructed formula fields
- Numeric (Beta)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)
    
    Note This feature is a Beta Service. Customer may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

## Supported Objects

Einstein Prediction Builder works with all custom objects and supports these standard objects.

- Account
- AiVisitSummary
- Asset
- AssignedResource
- Campaign
- Case
- Contact
- Contract
- ContractLineItem
- Entitlement
- Lead
- LinkedArticle
- LiveChatTranscript
- Opportunity
- Order
- OrderItem
- OpportunityLineItem
- Product2
- ProductConsumed
- Quote
- QuoteLineItem
- ServiceAppointment
- ServiceContract
- WorkOrder
- WorkOrderLineItem
- WorkType
- User

## Limits

The Details tab on the prediction scorecard shows various predictors for your model. It shows information about each predictor, such as the impact, correlation, and importance or weight. If your prediction model contains more than 100 predictors, it’s possible that you won't see them all. The scorecard shows you the top 100 predictors ranked by impact and by correlation. If your model has at least 100 predictors, the number displayed in the scorecard is likely to be from 100 through 200.

To build a successful prediction, your dataset must have enough records. Also, if your prediction object has segments, Einstein checks to see if each segment has enough records.

Here are the minimum data requirements.

 
| Type of Dataset | Minimum Number of Records |
| --- | --- |
| Overall dataset (or segment if dataset is segmented) | 400 |
| Example records (example set) | 400 |
| True and false values (binary fields only) | 100 per value |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)

Note By default, Einstein Prediction Builder only considers records that were created or modified in the last 2 years.

## Predictions in Sandbox

Predictions created in production aren’t copied to sandbox orgs. To use a prediction in sandbox, copy your licenses from production, and build a new prediction. For best results, use a recently refreshed, full sandbox.

#### See Also

- [How to Build an AI Prediction: A Step-by-Step Guide to Success](https://www.salesforce.com/content/dam/web/en_us/www/documents/guides/e-050-einstein-prediction-builder-guide-final.pdf)
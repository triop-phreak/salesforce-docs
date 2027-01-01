---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dfa532f81f8cf2cc8589746b38028bf04f671a5bd846c0565c91116be45efdb
title: Input Features to Get Opportunity Score Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_input_features_to_get_opportunity_score_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_input_features_to_get_opportunity_score_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56ec9ce476e07d503cd2a25ee341847a21a35e2e1bc8d5e2d9ff7568d151c757
description: Select input features from a set of calculated values. Get the opportunity score to identify high-revenue opportunities by analyzing factors related to opportunities.
products:
  - Automotive
release: "264"
---
# Input Features to Get Opportunity Score Predictions

Select input features from a set of calculated values. Get the opportunity score to identify high-revenue opportunities by analyzing factors related to opportunities.

  
| **INPUT FEATURE LABEL** | **OBJECT** | **DESCRIPTION** |
| --- | --- | --- |
| Opportunity ID | Opportunity | The unique identifier of the opportunity. |
| Won | Opportunity | Indicates whether the opportunity has been won. |
| Created Date | Opportunity | The date on which the opportunity record was created. |
| Last Activity | Opportunity | The date of the most recent activity related to the opportunity. |
| Service Appointment ID | Service Appointment | The unique identifier of the service appointment related to the opportunity. |
| ParentRecordId | Service Appointment | The identifier of the parent record related to the service appointment. |
| Status | Service Appointment | The status of the service appointment. |
| Line Item ID | Opportunity Line Item | The unique identifier of the line item related to the opportunity. |
| Opportunity ID | Opportunity Line Item | The unique identifier of the opportunity associated with the line item. |
| PricebookEntryId | Opportunity Line Item | The identifier of the price book entry associated with the opportunity. |
| Quantity | Opportunity Line Item | The number of items or units related to the opportunity. |
| TotalPrice | Opportunity Line Item | The total price calculated based on the quantity and list price for the opportunity. |
| Opportunity Preferred Seller ID | Opportunity Preferred Seller | The unique identifier of the preferred seller for the opportunity. |
| AccountRole | Opportunity Preferred Seller | The role or position of the account related to the opportunity. |
| Opportunity ID | Opportunity Preferred Seller | The unique identifier of the opportunity associated with the preferred seller. |
| Contact ID | Opportunity Preferred Seller | The unique identifier of the contact associated with the opportunity. |
| Account ID | Opportunity Preferred Seller | The account associated with the opportunity. |
| Activity ID | Task | The unique identifier of the task related to the opportunity. |
| Related to ID | Task | The identifier of the related record for the task. |
| Status | Task | The status of the task related to the opportunity. |
| Type | Task | The type of task related to the opportunity. |
| Created Date | Task | The date the task record was created. |
| Activity ID | Event | The unique identifier of the event related to the opportunity. |
| Related to ID | Event | The identifier of the related record for the event. |
| Type | Event | The type of event related to the opportunity. |
| End Date | Event | The end date of the event associated with the opportunity. |
| Contact Role ID | Opportunity Contact Role | The unique identifier of the contact role related to the opportunity. |
| Contact ID | Opportunity Contact Role | The unique identifier of the contact associated with the opportunity role. |
| Opportunity ID | Opportunity Contact Role | The unique identifier of the opportunity associated with the contact role. |
| Campaign ID | Campaign | The unique identifier of the marketing campaign associated with the opportunity. |
| Start Date | Campaign | The start date of the campaign associated with the opportunity. |
| Campaign Member ID | Campaign Member | The unique identifier of the campaign member associated with the opportunity. |
| Campaign Member ID | Campaign Member | The unique identifier of the campaign member. |
| Contact ID | Campaign Member | The unique identifier of the contact associated with the campaign member. |
| Responded | Campaign Member | Indicates whether the campaign member responded to the campaign. |
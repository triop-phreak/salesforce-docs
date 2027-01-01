---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d010eb98ed6fa7a9776653f3db9f40888e0edfbc2dc1e89479a728ce1087009
title: Embedded Dashboards with Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/concept_embedded_dashboards_with_tableau_next.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.concept_embedded_dashboards_with_tableau_next.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e8ff434d57ffe66d61a3b386bea9ddf8152faef511b286a7675ea4c776a1737
description: The Customer Lifecycle Analytics app in Tableau Next Hub includes dashboards and scorecards that you can embed in Lightning Experience pages to understand customer satisfaction and loyalty.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Embedded Dashboards with Tableau Next

The Customer Lifecycle Analytics app in Tableau Next Hub includes dashboards and scorecards that you can embed in Lightning Experience pages to understand customer satisfaction and loyalty.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:86.13037447988904%"> <col style="width:13.869625520110956%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Available in: Enterprise, Unlimited and Developer editions</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Available with the Feedback Managenent - Starter, and Feedback Management - Growth licenses, Data Cloud license, and one of these Tableau Next licenses: Tableau Next Creator, Tableau Next Customer, or Tableau Next Limited Consumer. See <a href="https://help.salesforce.com/s/articleView?language=en_US&amp;id=analytics.tua_admin_permsets_licenses.htm&amp;type=5" target="_blank">Tableau licenses</a> for the full list of applicable licenses.</td></tr></tbody></table>

Here’s some general information about the Tableau Next embedded dashboards and the questions they answer.

## Contact NPS

Determine if a customer's experience is an outlier or aligns with broader company trends. View Net Promoter Scores (NPS) at the individual contact level. Compare a specific person’s latest score against your organization's overall NPS.

Use the Contact NPS dashboard to answer key business questions, such as:

- What’s the latest NPS of the contact?
- What’s the overall NPS?

The dashboard supports filtering by Survey Response Metrics, allowing the embedded view to display NPS data scoped to a specific set of survey responses.

![Contact NPS dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_contact_nps_dashboard.png)

## Account NPS

Understand the health of specific business relationships and evaluate customer loyalty. Compare a specific account's Net Promoter Score (NPS) against your organization's overall average. Contextualize these scores with survey questions to identify which key accounts are thriving, neutral, or at risk of churn.

Use the Account NPS dashboard to answer these key business questions:

- What's the latest NPS of the account?
- What's the overall NPS?

The dashboard supports filtering by Account NPS Metrics, allowing the embedded view to display NPS data scoped to a specific account and its associated surveys.

![Account NPS dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_account_nps_dashboard.png)

## Case Customer Satisfaction

Pinpoint which cases resulted in high satisfaction and which require intervention. Compare a specific support case's CSAT rating against the average rating for all cases. View the exact survey question alongside the score to evaluate support rep performance and customer sentiment for every closed ticket.

Use the Case Customer Satisfaction dashboard to answer key business questions, such as:

- What’s the latest CSAT rating for the case?
- What’s the average of all the ratings?

The dashboard supports filtering by Survey Response Metrics, allowing the embedded view to display satisfaction rating data scoped to a specific set of survey responses.

![Case Customer Satisfaction dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_case_customer_satisfaction_dashboard.png)

## Contact Customer Satisfaction

Understand individual customer sentiment and identify who is satisfied or at risk of churn. Compare a specific contact's latest rating against your organization's overall average.

Use the Contact Customer Satisfaction dashboard to answer key business questions, such as:

- What’s the latest CSAT rating of the contact?
- What’s the average of all the ratings?

The dashboard supports filtering by Survey Response Metrics, allowing the embedded view to display satisfaction rating data scoped to a specific set of survey responses.

![Contact Customer Satisfaction dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_contact_customer_satisfaction_dashboard.png)

## Single Customer NPS Lifecycle

Pinpoint where an individual’s experience is thriving or failing. View a customer's latest score alongside their average ratings per lifecycle stage. Identify exactly when dissatisfaction occurs to make targeted service improvements.

Use the Single Customer NPS Lifecycle dashboard to answer key business questions, such as:

- Which stage of the customer’s lifecycle needs attention?
- What’s the average score across the stages of the customer lifecycle?
- What’s the latest NPS?

The dashboard supports filtering by Submitter Dataset and Survey, allowing the embedded view to display data scoped to specific survey submitters or surveys.

![Single Customer NPS Lifecycle dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_single_customer_nps_lifecycle_dashboard.png)

## Single Customer CSAT Lifecycle

Pinpoint exactly where an individual’s satisfaction rises or falls throughout their journey. Identify specific lifecycle friction points before they lead to churn to make proactive interventions.

Use the Single Customer CSAT Lifecycle Map dashboard to answer key business questions, such as:

- Which stage of the customer’s lifecycle needs attention?
- What’s the average rating across the stages of the customer lifecycle?
- What’s the latest CSAT rating?

The dashboard supports filtering by Submitter Dataset and Survey, allowing the embedded view to display data scoped to specific survey submitters or surveys.

![Single Customer CSAT Lifecycle dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_single_customer_csat_lifecycle_map_dashboard.png)

## Customer NPS Lifecycle

Visualize how customer loyalty and sentiment shift across journey stages, use the Customer NPS Lifecycle dashboard. Correlate NPS scores with customer emotion to identify detractor hotspots and uncover the root causes behind shifts in brand advocacy.

Use the Customer NPS Lifecycle dashboard to answer key business questions, such as:

- Which stage of the customer’s lifecycle can be improved?
- What’s the NPS for the lifecycle?
- How many customers responded to the survey?
- What’s the total customer base?
- How many responses did we get?
- What’s the NPS across engagement channels and stages of the lifecycle?

![Customer NPR Lifecycle dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_customer_nps_lifecycle_dashboard.png)

## Customer CSAT Lifecycle

Understand customer satisfaction across the entire customer journey. Benchmark average CSAT scores against specific lifecycle stages and feedback channels to identify exactly where friction occurs. Prioritize operational improvements where they have the most significant impact on retention.

Use the Customer CSAT Lifecycle dashboard to answer key business questions, such as:

- What’s the average CSAT rating?
- How many responses did we get?
- Which stage of the customer’s lifecycle can be improved?
- What’s the CSAT rating across engagement channels and stages of the lifecycle?

![Customer CSAT Lifecycle dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_customer_csat_lifecycle_map_dashboard.png)
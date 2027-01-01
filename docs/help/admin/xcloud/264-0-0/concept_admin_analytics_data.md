---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d3017611aced0381a3d0b3adb4ffb725488504fef3c2d72a69ab22f3e5cdf3c
title: The Data Needed to Create the Customer Lifecycle Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/concept_admin_analytics_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.concept_admin_analytics_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b92fa6fdf4bdf74ac38f9ca8d44263a5c2e630fee77a5f9721d9a84f587e6c9
description: Your org’s data has to meet specific requirements before you can create an app from the Customer Lifecycle Analytics template.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# The Data Needed to Create the Customer Lifecycle Analytics App

Your org’s data has to meet specific requirements before you can create an app from the Customer Lifecycle Analytics template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions where Salesforce Surveys is enabled.</td></tr></tbody></table>

Your org must have at least one record in each of the following objects:

- Survey
- SurveyQuestion
- SurveyQuestionResponse
- SurveyVersion
- SurveyInvitation
- SurveySubject
- Account
- SurveyQuestionChoice

While creating the app, if your org’s data doesn’t meet the minimum requirements, you see a message describing what to fix.
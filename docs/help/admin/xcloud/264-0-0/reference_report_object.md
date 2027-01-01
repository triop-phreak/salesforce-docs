---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa928375a07a39c6f749ff6831c088384b76afb66e5e197bc169668c79a2d58f
title: Survey Objects for Report Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/reference_report_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.reference_report_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d19829c6e47320e4d6fe7738edab68653af26a85fa37a1176e6c25746fed763
description: Use the survey objects to create different types of reports depending on your use case.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Survey Objects for Report Types

Use the survey objects to create different types of reports depending on your use case.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

## Survey Question Responses

View the responses from one or more versions of a survey. Use the Created By: Full Name field to see the name of the participant who responded.

## Survey Question Scores

View individual and overall scores for one or more questions.

Salesforce automatically updates question scores as soon as a response is registered, except when a participant changes or deletes a response they already submitted. To view updated responses, see the value in the Survey Question Response object.

## Survey Subjects

Stores the invitations and responses related to other objects. Survey Subject records aren’t available in Lightning Experience. For a complete list of objects that Survey Subjects supports, see the EntitySubjectType list in the SurveySubject object reference documentation.

## Survey Versions

View the different versions of a survey and the responses related to each.
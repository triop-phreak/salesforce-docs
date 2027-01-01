---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05acaded3b7ad4f274ececb496e3e1cb104304f699cbc6d567d2774160e580c2
title: Considerations for Sending Email Invitations to Gather Feedback on Support Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/concept_use_survey_service_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.concept_use_survey_service_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53501a8468371bb2cb1f8cffbdab98388eb3d04a9e50a3085448a54e7660c2e8
description: Review these considerations and follow these best practices when you send survey invitation emails to customers to get feedback on their support experience.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Considerations for Sending Email Invitations to Gather Feedback on Support Cases

Review these considerations and follow these best practices when you send survey invitation emails to customers to get feedback on their support experience.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

Keep in mind these considerations when you send survey email invitations to gather feedback on cases.

- In Surveys Setup, make sure that you've selected a default Experience Cloud site for public survey invitations.
- You can generate survey invitations only for cases with a related contact. The contact receives the invitation.
- With the survey open in Survey Builder, go to Default Settings to specify the content of the email invitation. If you don't define the survey's email settings, the content of the invitation depends on the types of questions in the survey.
    - If the survey contains one Net Promoter Score (NPS), one rating, and one score question, the email invitation includes all of the questions.
    - If the survey contains multiple Net Promoter Score (NPS), rating, and score questions, the email invitation includes one question of each type.
    - If the survey doesn't contain a Net Promoter Score (NPS), rating, or score question, the invitation includes a link to the survey.
- Each invitation is unique. When a participant responds, their contact name is included in the response record.
- Each invitation is related to the case record and to the case owner record.
- Cases can't be closed when the associated survey’s owner is inactive.
- A survey invitation record can’t be created for a case when the associated survey’s owner is inactive.
- Invitations expire in 90 days.
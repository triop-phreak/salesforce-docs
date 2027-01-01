---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e47fa63d79b2388473f19e882e52f1b8f873b6c3ac51d21e7d2f3b7149e821e
title: Define Default Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_default_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_default_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d01aa3603830798ff5e503f6d2d1602c8d596f4b844aeaf0ea90b54b7fa65c7
description: Define the default for email, language, engagement context, and invitation settings for your surveys.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Define Default Settings

Define the default for email, language, engagement context, and invitation settings for your surveys.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

1. In the Survey Builder, click ![More option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/survey_builder_menu.png), and then select **Default Settings**.
2. In the Email Settings section, define the settings for emails sent using Support Settings, Case Auto-Response Rules, and the Send Survey action in the Process Builder or Flows.
    1. For Content, select whether you want to embed the survey link or a particular question in the email invitation.
        
        You can embed like or dislike, Net Promoter Score (NPS), rating, or score questions.
    2. For Email Templates, select the email template.
    3. For Email Sender Address, select the email address to send the survey.
3. In the Language Settings section, select the language used to create the survey. When participants outside your organization open a survey invitation, they can select the language they want to use to respond. Participants also see survey components such as the Next or Previous buttons in the language used to create the survey.
4. In the Engagement Context Settings section, select a custom metadata type that determines the engagement context of the survey invitation. Setting an engagement context helps you collect additional information about the targeted participant groups. Use the engagement context information to gain actionable insights about the participants.
5. In the Invitation Settings section, select the users who have edit access to survey invitation records. Edit access to invitation records allows someone to see the survey responses of the invitation recipient. By default, survey owners have edit access to invitation records. If desired, you can also give edit access to owners of records associated with the invitation.
    
    Invitations emailed by Support Settings, Case Auto-Response Rules, and processes defined in the Process Builder are shared with record owners.
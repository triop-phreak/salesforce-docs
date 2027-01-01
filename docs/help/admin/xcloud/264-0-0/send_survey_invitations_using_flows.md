---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cbef1276a72306bc240adf4ec926bf4c9165430704d5c84464d553aea71707a
title: Send Survey Invitations Using Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/send_survey_invitations_using_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.send_survey_invitations_using_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 828c2f0c1adfdf8d8c5add5af33fd7dd55c665a6ec034d8cdf7f8ec32c8fb840
description: Use Flow Builder to automatically email survey invitations to leads, contacts, and users in your org based on a condition, such as when a customer support case closes. While flows send survey email invitations by default using the standard Salesforce email service, which has daily sending limits, you can also send them directly through Marketing Cloud. This is an ideal use case when you need to send a high volume of survey email invitations, as it allows you to reach a wider range of audience and exceed the 5,000 daily email limit.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Send Survey Invitations Using Flows

Use Flow Builder to automatically email survey invitations to leads, contacts, and users in your org based on a condition, such as when a customer support case closes. While flows send survey email invitations by default using the standard Salesforce email service, which has daily sending limits, you can also send them directly through Marketing Cloud. This is an ideal use case when you need to send a high volume of survey email invitations, as it allows you to reach a wider range of audience and exceed the 5,000 daily email limit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Unlimited, and Developer Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_survey_response_pack.htm&amp;type=5&amp;language=en_US" target="_blank">Survey Response Pack</a>, <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_feedback_management_starter.htm&amp;type=5&amp;language=en_US" target="_blank">Feedback Management - Starter</a>, or <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_feedback_management_growth.htm&amp;type=5&amp;language=en_US" target="_blank">Feedback Management - Growth</a> licenses. To send through Marketing Cloud, you also need a Marketing Cloud license such as <a href="https://help.salesforce.com/s/articleView?id=xcloud.base_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Foundations</a>, <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_main.htm&amp;type=5&amp;language=en_US" target="_blank">Marketing Cloud Growth</a>, <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_main.htm&amp;type=5&amp;language=en_US" target="_blank">Marketing Cloud Advanced</a>, or <a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_evolution.htm&amp;type=5&amp;language=en_US" target="_blank">Marketing Cloud Account Engagement</a>.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Flow, and then select **Flow**.
2. In Flow Builder, add an **Action element**.
3. In the action search, select **Send Survey Invitation**.
4. Select the survey you want to send.
5. Select the **Send survey with Marketing Cloud** checkbox.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note This option is only visible if Marketing Cloud is provisioned and the necessary setup is completed in your org.
6. Configure recipients by mapping the flow variables for example, Contact ID, Lead ID, or User ID
7. **Save** and **Activate** your flow.
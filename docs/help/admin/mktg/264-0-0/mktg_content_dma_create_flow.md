---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba1d3df5274cb3ab3065e5ace72eec8a71465741fcc1d1c9b97d91f9e2e0b607
title: Make an Approved Email Template Available
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_dma_create_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_dma_create_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5acd6c9297d8e850a02f362ca906500e81df66c6f93aeb28fbda35cfec3e2e9f
description: To make marketer-approved emails and email templates available, first create an event-triggered flow manually or from a pre-built template. Then, customize the flow to include your approved template and configure the sender settings, scheduling options, and delivery preferences. When you activate the flow, users can personalize and send distributed messages by using the template.
products:
  - Marketing
release: "264"
---
# Make an Approved Email Template Available

To make marketer-approved emails and email templates available, first create an event-triggered flow manually or from a pre-built template. Then, customize the flow to include your approved template and configure the sender settings, scheduling options, and delivery preferences. When you activate the flow, users can personalize and send distributed messages by using the template.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

[View required permissions](https://help.salesforce.com/s/articleView?id=mktg.mktg_dma_permissions.htm&release=264.0.0&type=5 "Assign the required permissions for creating email templates and sending Distributed Marketing and Alerts messages.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note As of Winter ’27, create your Distributed Marketing and Alerts flow from a pre-built template to keep the structure consistent and launch faster without rebuilding the same flow from scratch each time. When building a new flow, click **Browse Templates** to access them.

After you’ve created an email template, follow these steps to configure the flow manually.

1. From a campaign record, create an event-triggered flow and open it.
2. In the Start element, select the **Distributed Marketing and Alerts Message** event type.
3. Choose from the optional sender settings.
    
    - **Scheduled sending**: Allow users to schedule their email send. If you turn this on, [set up the additional flow logic](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_dma_create_flow.htm&release=264.0.0&type=5 "After setting up the Distributed Marketing and Alerts flow, configure the additional flow logic so the flow sends the email at the scheduled date and time.").
    - **Send on behalf of**: Allow users to send using a specific From email address of a lead, contact, or person account. First, go to Setup and create a custom lookup field on the campaign object for the user. Then return to the template flow and select the specific user.
4. Add a **Send Email Message** element.
    1. Select the published email content or template that you want to make available to users.
    2. Select a workspace and folder to save emails created from this template.
5. Configure the rest of the settings.
    
    If dynamic sending or dynamic reply options are enabled in the Send Email Message element, the system ignores the Send on Behalf of settings in the Distributed Marketing and Alerts Message event.
6. To make the template available, save and activate the flow.

## Customize the Flow for Scheduled Sending

After setting up the Distributed Marketing and Alerts flow, configure the additional flow logic so the flow sends the email at the scheduled date and time.

1. After the Start element, add a **Wait Until Date** element.
    1. To get the scheduled date from a field, select **Get from Attribute**.
    2. In the Attribute field, select **Event** | **Scheduled Time**.
2. Configure flow elements to prevent sending when a user cancels an email. These steps check the status of the email to make sure that it's scheduled to send.
    
    1. After the Wait Until Date element, add a **Get Records** element.
    2. For the data source, select **Salesforce Object** | **List Email**.
    3. Set these filtering conditions:
        
        - Condition Requirements: **All Conditions Are Met (AND)**
        - Field: **List Email ID**
        - Operator: **Equals**
        - Value: **Event** | **List Email Id**
    4. After the Get Records element, add a **Decision** element. For one of the two outcomes, configure the criteria to check if an email is canceled or scheduled to send:
        
        - Outcome Label: **Yes**
        - Outcome API Name: **Yes**
        - Condition Requirements: **All Conditions Are Met (AND)**
        - Resource: **List Email from Get List Email** | **Status**
        - Operator: **Equals**
        - Value: **Scheduled**
    5. On the decision branch that checks for a scheduled email, add a **Send Email Message** element. Configure the rest of the settings.
        
        Emails that are canceled go down the alternate path and flow doesn't send them.
    
    ![An event-triggered flow with a wait until date element, get records element, decision element, and send email message element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_dma_scheduled_sends.png)
3. To make the template available, save and activate the flow.

After you activate the flow, users can create and send a Distributed Marketing and Alerts message by using the designated email template. Each email enters the flow and sends on the schedule set by the user.
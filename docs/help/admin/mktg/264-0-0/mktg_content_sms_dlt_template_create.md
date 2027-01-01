---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 691113a0035c1ec4dede66d78f41c65bd29e8b7dc40541ed7a951a59e1a5dd38
title: Create an SMS Message from a DLT Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_sms_dlt_template_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_sms_dlt_template_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8510d55926688fda7d59f1919d558a4ca4c7fbee2520ee337b5bfedae93c299
description: Create an SMS message directly from an approved Distributed Ledger Technology (DLT) template. This process automatically pulls your approved text into the marketing workspace, where you can define variables, personalize content with merge fields, and prepare the message for use in automated flows.
products:
  - Marketing
release: "264"
---
# Create an SMS Message from a DLT Template

Create an SMS message directly from an approved Distributed Ledger Technology (DLT) template. This process automatically pulls your approved text into the marketing workspace, where you can define variables, personalize content with merge fields, and prepare the message for use in automated flows.

1. From your marketing workspace, open the DLT template that you want to use.
2. On the template details page, click ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/actions_button.png) next to **Edit**, and then select **Create Content**.
3. Enter a message title and description. The Message field is automatically populated from the template.
4. Enter the values for variables used in the message, such as URL, Alphanumeric, or Numeric. Alternatively, you can also use merge fields to replace the variables in the message.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)
    
    Note There are no validations to make sure that you’re entering the correct value. Using blocklisted values can cause the carrier to reject your messages.
5. To shorten links in your message, select **Shorten links for tracking clickthrough rates**. For more details, see [Considerations for Using Link Shortener in India](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_sms_link_shortener.htm&release=264.0.0&type=5 "Before using Marketing Cloud shortener, keep these considerations in mind.").
6. Save and publish the message.
7. To preview the message, click **Preview**. Select one of the published audience segments and the sample recipient.
8. After creating your message, build a segment-triggered flow to send this message to a specific audience. In the flow, add the **Send SMS Message** action, and then select the Sender Code associated with your DLT template.
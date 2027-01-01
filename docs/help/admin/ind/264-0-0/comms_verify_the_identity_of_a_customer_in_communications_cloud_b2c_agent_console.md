---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 391787de2c5585cb4ecebe38608d993a5777843f866e4ecb39d80b64730de8bc
title: Verify the Identity of a Customer in Communications Service Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_verify_the_identity_of_a_customer_in_communications_cloud_b2c_agent_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_verify_the_identity_of_a_customer_in_communications_cloud_b2c_agent_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8bac0a076955998b40c3d5e1c19cce9c5c30263c4124fea5ad61349bc440170
description: When a customer calls or initiates an in-person engagement, verify the customer's contact with Identity Verification from the Communications Service Console.
products:
  - Communications
release: "264"
---
# Verify the Identity of a Customer in Communications Service Console

When a customer calls or initiates an in-person engagement, verify the customer's contact with Identity Verification from the Communications Service Console.

With contact information verification, you can verify the identity of a caller before discussing their personal contact details. You can also verify a caller engaging in connection to their related business account by verifying their employee contact details.

Your Salesforce admin can enable Identity Verification via phone or voice call. See [Set Up Communications Service Console](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_communications_cloud_agent_console.htm&release=264.0.0&type=5 "To set up Communications Service Console, follow these instructions:").

Your Salesforce admin also configures how to use Identity Verification in your org. For example, if you use the out-of-the-box Identity Verification flow, then the Search function checks the registered account phone number or name. See [Customize the Communications Identity Verification Flow](https://help.salesforce.com/s/articleView?id=ind.comms_customize_the_communications_identity_verification_flow.htm&release=264.0.0&type=5 "Identity verification guides service agents through the process of verifying a customer's personal information. The flow updates Engagement Interaction, Engagement Attendee, and Engagement Topic records based on the details of the verification, such as who participated in the call and what the call was about.").

Launch Identity Verification in one of these ways:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note If you’re manually creating a record, then start from the first step. If the engagement is initiated over Open CTI or Omni-Channel, directly start from the seventh step.

- If Salesforce Open CTI is configured in your org, then when you accept a call, the Engagement Interaction page opens. The Engagement Interaction record page shows information related to Engagement Attendees and Engagement Topic with identity verification embedded on the page. If the caller calls from a registered phone number, the Initiating Attendee field on the record page is autopopulated. For more information on answering incoming calls when logged in to a softphone, see [Answer a Call Using a Softphone](https://help.salesforce.com/s/articleView?id=service.cti_answeringacall.htm&language=en_US).
- If Omni-Channel (Salesforce Voice) is configured in your org, then when you accept a call, the Voice Call record page opens. The Voice Call record page shows information related to Engagement Attendees and Engagement Topic with identity verification embedded on the page. For information on answering incoming calls in the Omni-Channel utility, see [Answer and Make Calls](https://help.salesforce.com/s/articleView?id=service.voice_agents_make_calls.htm&language=en_US).
- If a customer initiates an in-person engagement, then you can manually create an Engagement Interaction record.

1. From the App Launcher, find and select **Engagement Interactions**.
2. Click **New**.
3. If you’ve identified the customer, then enter the initiating attendee. This is the account or the contact for the customer who initiated the engagement—because the out-of-the-box configuration supports contact search, populate the customer’s contact. The identity verification skips the Search step if you populate the initiating attendee. If you haven’t identified the customer at this point, then leave the initiating attendee field blank. If left blank, the identity verification includes a Search step for customer identification.
4. Enter the start date and time for the engagement.
5. Select the channel of communication.
6. Save your changes.
7. Select the **Search Type**. Select **Contact Search** to proceed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note If your org’s Identity verification flow is customized to allow a customer’s representative to initiate an engagement, then you can verify the identity for both people. See [Verify a Customer and Their Representative](https://help.salesforce.com/s/articleView?id=ind.verify_a_customer_and_their_representative.htm&language=en_US).
8. Enter the required last name, and then click **Next**.
9. Ask the caller about their account and role, and scroll through the search results.
10. Select the relevant result, and then click **Next**.
11. Ask questions to verify the required and additional information and then mark the fields based on the caller’s answer by clicking ![Right Check Mark Verify Button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/communications_service_console_idv_checkmark_20px.png)or ![Cross Check Mark Button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/communications_service_console_idv_incorrect_mark_20px.png) respectively.
    
    Your admin configures the questions. Verification succeeds only if the person correctly answers all the questions in the required information section and the required number of questions in the additional information section. If the engagement is about the customer, verification ends here. Upon successful verification, the Account 360 sub tab is launched, and you can process their request. If verification fails, you’re asked to stop processing the caller’s request.

Based on the contact information and purpose of the call, the relevant personal or business Account 360 tab is launched upon successful verification. For personal accounts, all relevant personal account information appears and the Assets tab shows assets purchased by the personal account as service cards. For business accounts, all relevant business account information appears and the Assets tab shows assets purchased by the business account as a Salesforce standard related list.

See Also

[Identity Verification](https://help.salesforce.com/s/articleView?id=ind.fsc_identity_verification.htm&type=5&language=en_US)
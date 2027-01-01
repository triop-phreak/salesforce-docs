---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30029141432fcd71e4c0bf352aa2df2e7de1dbbc06cfc5d53888aeeb59e6aa17
title: Set Up a Post-Call Experience Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_set_up_a_post_call_experience_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_set_up_a_post_call_experience_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43c1370602eff15bbdf99e6fcd8abceba66f1390821e4deeedacea1c6be10377
description: Automatically run a follow-up flow when the last rep disconnects from a call to collect customer feedback, log call details, offer callbacks, or perform automated background updates.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up a Post-Call Experience Flow

Automatically run a follow-up flow when the last rep disconnects from a call to collect customer feedback, log call details, offer callbacks, or perform automated background updates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This article applies to: Salesforce Voice (Native Telephony)</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45256e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45256e60 ">To setup a post call experience:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45256e60 ">Agentforce Contact Center Admin (Salesforce Voice) Permission Set</td>

          </tr>
        </tbody>
      </table>

Let’s consider a customer service scenario where a client calls a banking support helpline to resolve a critical account issue. After the representative resolves the issue and hangs up, the line remains open, and the system automatically triggers an interactive IVR survey. This allows the customer to rate their experience and provide instant feedback while the interaction is still fresh, providing the support team with real-time customer satisfaction data without requiring manual effort from the agent.

1. Configure the Main Omni-Channel Flow
    1. From **Setup**, enter Flows in the Quick Find box, then select **Flows**.
    2. Click **New Flow** and select **Omni-Channel Flow**.
    3. Add a Play Prompt element to play a welcome message for the caller:
        
        - Label: welcome
        - API Name: welcome
        - Set Timeout Length:
            - Amount of Time: 1
            - Units: Days
        - Prompt Type: Select Message
        - Language: English (United States)
        - Voice Profile: Juniper
        - Message: Welcome to our post-call experience. Please stay on the line after your conversation to provide your feedback.
        - User Response Settings: Not Required.
    4. Click ![add icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_add_icon.png) and search for Set End Call Experience to add the post-call action:
        
        - Label: post call experience
        - API Name: post\_call\_experience
        - Record Id: {!recordId}
        - End Call Experience Flow: Select your target follow-up flow (e.g., IVR Survey).
            
            The flow appears in the dropdown only after you create it in Step 2.
        - Under Flow Input Parameters, select **recordId**, Turn On and map it to **{!recordId**}.
    5. Add a Route Work element to route the call to an available agent:
        
        - Label: route work
        - API Name: route\_work
        - How Many Work Records to Route?: Single.
        - Record ID Variable: `{!recordId}`
        - Service Channel: Phone.
        - Route To: Queue.
        - Queue: queue (e.g., coldtransferqueue111).
    6. **Save** and **Activate** the flow.
2. Configure the Post-Call Survey Flow
    1. Create a new Omni-Channel Flow (e.g., named IVR Survey).
    2. Add a Play Prompt element to conduct the survey and collect DTMF inputs:
        
        - Label: IVR Survey
        - API Name: IVR\_Survey
        - Prompt Type: Select Message
        - Language: English (United States)
        - Voice Profile: Juniper
        - Message: This is a survey call. You interacted with a bank customer service executive. For the experience, please rate us between 1 to 5, with 1 being the lowest and 5 being the highest.
        - Under **User Response Settings**:
            - Define Dual-Tone Multi-Frequency (DTMF) Response Values: Add 1, 2, 3, 4, and 5.
            - Minimum Input Value Length: 1
            - Maximum Input Value Length: 1
            - Set Response Delimiter: #
            - Response Timeout: 10 Seconds
            - Digit Response Timeout: 5 Seconds
            - Response Retry: Turn on and set Retry Count to 3, and enter custom retry message: Sorry, didn't get the input. Please try again!.
    3. Add a second Play Prompt element to thank the caller:
        
        - Label: Thank you
        - API Name: Thank\_you
        - Prompt Type: Select Message
        - Language: English (United States)
        - Voice Profile: Juniper
        - Message: Thank you for the survey response. Have a good day!
    4. Add an End Call element to disconnect the line:
        
        - Label: Disconnect Call
        - API Name: Disconnect\_Call
    5. Connect the elements to End, then **Save** and **Activate** your flow.
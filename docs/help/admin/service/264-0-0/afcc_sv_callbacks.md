---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ba1da9f1415690409e3cd6b458e62dc821de1bf70966d7cd835ff1981fbf057
title: Configure Callbacks for Salesforce Voice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_callbacks.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_callbacks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fcd7aa459e64125110fa937dba37cdb36443910a153b3b51232142f639f4e12
description: Don’t make your customers wait when no rep is available to take their call. Give them an option to request a callback.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configure Callbacks for Salesforce Voice

Don’t make your customers wait when no rep is available to take their call. Give them an option to request a callback.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32223e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32223e75 ">To configure callback in Agentforce Contact Center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32223e75 ">
              <p>Agentforce Contact Center Admin (Salesforce Voice) permission set. </p>
              <p style="margin-bottom:0;">Learn how to view
                <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&amp;language=en_US" target="_blank">permissions in this permission set</a>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Salesforce Voice uses contact requests to store callback information for voice calls routed by Omni-Channel. A contact request is a Salesforce object that represents a customer’s request for your organization to get back to them about an issue or inquiry. At a scheduled time or when a rep becomes available, the contact request is pushed to the rep in the Omni-Channel utility. If you set up the feature to dial automatically, once the rep accepts the request, Omni-Channel initiates the callback by automatically dialing the customer’s number from the contact request. If you set up the feature so that reps can preview the contact request details first, reps accept the request then review details. To start the callback, they manually click to dial the outbound number specified in the contact request.

## Consider Callback Configuration Options

You can set up callbacks for Salesforce Voice through one of these options:

- Interactive voice response (IVR): Configure an Omni-Channel flow that creates contact requests and routes them to reps.
- Web forms: Capture customer data via a web form to generate contact requests. Then use a record-triggered flow to route the contact requests to reps.
- Agentforce Voice: AI agents gather information and automatically create contact requests. An Omni-Channel flow then routes the contact requests to reps.

This article explains how to use IVR to create and route contact requests.

## Before You Begin

- [Create or edit a service channel](https://help.salesforce.com/s/articleView?id=service.service_presence_create_service_channel.htm&language=en_US) that supports routing contact requests.
- [Define or edit a routing configuration](https://help.salesforce.com/s/articleView?id=service.service_presence_create_routing_configuration.htm&language=en_US).
    - Set Routing Model to Most Available or Least Active. External Routing isn’t compatible with Salesforce Voice (Native Telephony).
    - Because the routing configuration is for a queue that handles callbacks as outbound voice calls, set Percentage of Capacity to 100%.
- [Create or edit a queue.](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&language=en_US) Add Contact Request as a supported object. Associate the queue with the routing configuration and add contact center reps to the queue. Reps in this queue must have [access to a presence status](https://help.salesforce.com/s/articleView?id=service.omnichannel_set_access_presence_statuses.htm&language=en_US) where they’re available to receive and make voice calls and handle contact requests.
- [Provision a number](https://help.salesforce.com/s/articleView?id=service.afcc_sv_procure_number.htm&release=264.0.0&type=5 "Claim a number to make and receive calls from the Agentforce Contact Center.") and [add a Voice channel](https://help.salesforce.com/s/articleView?id=service.afcc_sv_create_channel.htm&release=264.0.0&type=5 "Create a voice channel for a toll free or 10-digit long code Public Switched Telephone Network (PSTN) number.") to your Agentforce Contact Center.

## Configure Queued Callbacks through an Omni-Channel Flow

To route callbacks to available reps right away, without specifying callback timing, configure your IVR for queued callbacks. Create an Omni-Channel flow that offers the callback option, creates a contact request, and routes the request to a rep. Although the flow details can differ based on your business logic, the flow must cover the basics. Review the following example, which illustrates how to use an IVR in an Omni-Channel flow to create and route queued callbacks to a rep.

1. In Flow Builder, create an [Omni-Channel flow](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_a_flow.htm&language=en_US).
2. In the Manager tab, add variables for the Omni-Channel flow. For each of them, select Data Type of Text.
    1. Add a `recordId` variable and mark it as available for input.
    2. Add a `CallerName` variable.
    3. Add a `CallbackNumber` variable.
    4. Add a `CallerPhoneNumber` variable.
    5. Add a `contactRequestId` variable.
3. To store a Salesforce Voice Call record ID in the recordId flow variable and store the incoming caller’s phone number in the CallerPhoneNumber variable, add a Get Records action to the flow.
    
    1. In the Object field, select Voice Call.
    2. Add a condition where Voice Call ID equals recordId.
        
        ![In the Get Records action, voice call is the object. Filter voice call records where all conditions are met and voice call ID equals recordId](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_getvc.png)
    3. For How Many Records to Store, select **Only the first record**.
    
    1. For How to Store Record Data, select **Choose fields and assign values (advanced)**.
    2. For Where to Store Field Values, select **In separate variables**.
    3. In the Field field enter FromPhoneNumber, and in the Variable field enter CallerPhoneNumber.
4. To associate the Voice Call with a specific contact and store a name in the CallerName variable, add another Get Records action to the flow.
    1. In the Object field, select Contact.
    2. Add a condition where Business Phone equals CallerPhoneNumber.
        
        ![Get records action for a Contact where Business Phone equals CallerPhoneNumber](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_get_contact.png)
    3. For How Many Records to Store, select **Only the first record**.
    4. For How to Store Record Data, select **Choose fields and assign values (advanced)**.
    5. For Where to Store Field Values, select **In separate variables**.
    6. In the Field field enter FirstName, and in the Variable field enter CallerName.
5. To welcome callers, add a Play Prompt action with a greeting.
    1. In the Record ID Variable field, enter {!recordId}.
    2. For Prompt Type, select **Message** to enter text read by an AI Voice Profile. Or, to use a prerecorded prompt, select **Media**.
    3. To optionally personalize the greeting, use the CallerName variable in the message.
        
        ![Play Prompt action with a message that greets the customer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_welcome.png)
6. Optionally, to check queue status, add a Check Availability for Routing action.
    1. Select the Service Channel that supports voice calls, and Check Availability for Queue.
    2. Choose **Select Queue**, and select the queue that the call would get routed to.
    3. For Return Output, select **Return all**.
7. To the estimated wait time and prompt callers to choose whether to request a callback or wait in a queue, add a Play Prompt action.
    1. In the Record ID Variable field, enter `{!recordId}`.
    2. For Prompt Type, select **Message** to enter text read by an AI Voice Profile. Or, to use a prerecorded prompt, select **Media**. As an example, your prompt can instruct callers to press 1 to stay in a queue or press 2 to request a callback.
        
        ![The Play Prompt action configured so that a prompt is played that gives the customer an option to get a callback](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_playprompt.png)
    3. In Response Details, turn on **User Response Settings**. Enter Dual-Tone-Multi-Frequency (DTMF) Response Values that match the instructions from your prompt.
        
        ![In Response Details, DTMF response values are set to 1 and 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_playprompt_response.png)
8. Add a Decision action.
    1. Add outcomes that correspond to outputs from the Play Prompt Action. For example, add a Queue option where the Dual-Tone-Multi-Frequency value equals 1 and a Callback option where the Dual-Tone-Multi-Frequency value equals 2.
    2. For each Outcome, in the Resource field, search for Outputs, select the Play Prompt action where you asked for a user response, and then select Dual Tone Multi-Frequency.
        
        ![In the Decision action, Define Manually is selected, and Outcome Details are added for a Queue option and a Callback option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_decision.png)
9. For the Queue option, add a Route Work action to route the Voice call to a queue.
10. For the Callback option, you can optionally add logic to confirm the callback number and give the customer the option to set a new callback number that’s different from the one they called with. Then you set the callback number by using an Assignment action.
    
    ![A section of an Omni-Channel flow that contains logic to confirm the callback number and give the customer the option to set a new callback number that’s different from the one they called with.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_number_options.png)
    
    For a simplified example, add an Assignment action. In the Variable field, enter CallbackNumber. In the Value field, enter CallerPhoneNumber.
11. To create a Contact Request object and associate callback information with it, add a Create Records action.
    
    1. Select Manually for How to set record field values.
    2. Select Contact Request as the object.
    3. To set values for the Contact Request fields, make selections in the Set Field Values section. See next steps for details.
    4. (Required) To mark the contact request as a callback, add the Is Callback field and set the value to True.
    5. (Required) To set a phone number for the callback, add the Preferred Phone Number field and set its value to CallbackNumber.
    6. (Required) To relate the contact request to the voice call, search for WhatId and add the Related To ID field, which represents the WhatId. Set its value to `recordId`.
    7. (Optional) To specify the service channel that handles callbacks, add the Preferred Channel field and set the value to the service channel that you created for voice calls.
    8. (Optional) To specify the number of callback attempts and delays between callback attempts, add the Available Callback Attempts and Delay Between Callback Attempts fields and set their values. The maximum callback attempts value is 5. The maximum delays between callback attempts value is 10,080 minutes (7 days). If you don’t set a number of callback attempts, the customer receives one callback attempt only with no callback retries.
    9. (Optional) To give the rep time to gather context and preview the contact request details before clicking to dial the outbound call to the customer, add the isPreviewCallback field and set the value to True. Without this field set to true, Omni-Channel dials the call automatically after it routes the contact request and the rep accepts it.
    
    ![In the Create Records action, for a contact request object, multiple fields and their values are set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callbacks_create_records.png)
12. To route the callback, add a Route Work action.
    
    1. In the How Many Work Records to Route field, select **Single**.
    2. In the Record ID Variable field, enter `{!ContactRequestId}`.
    3. Select the service channel that routes contact requests.
    4. In the Route To field, select a destination.
    
    ![In the Route Work action, route a single record with the variable contactRequestId to a channel and queue](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_routework.png)
13. To let the customer know that their callback request is processed, add a Play Prompt action with a message telling the customer that someone will return their call.
14. To end the call, add an End Call action.
15. Save and activate the Omni-Channel flow.
16. To link the Omni-Channel flow to the claimed phone number, from Setup, in the Quick Find box, enter Communication Channels, and then select **Communication Channels**.
17. In the **All Channels** tab, go to the channel you want to manage and click to see its details.
18. In the Omni-Channel Routing section, click **Edit**.
19. In the Routing Type field, select Omni-Flow. In the Flow Definition field, select the Omni-Channel flow that you created. Select a fallback queue.
20. Save your work.

## Configure Scheduled Callbacks through an Omni-Channel Flow

For scheduled callbacks, customers request a callback for a specific time, or admins control callback timing options. After a specified delay, Omni-Channel routes the contact request to a rep. Create an Omni-Channel flow that offers the callback option, creates a contact request, and routes the request to a rep at the specified time. Although the flow details can differ based on your business logic, the flow must cover the basics. Review the following example, which illustrates how to use an IVR in an Omni-Channel flow to create and route scheduled callbacks to a rep.

1. In Flow Builder, create an [Omni-Channel flow](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_a_flow.htm&language=en_US).
2. In the Manager tab, add variables for the Omni-Channel flow. For each of them, select Data Type of Text.
    1. Add a `recordId` variable and mark it as available for input.
    2. Add a `CallerName` variable.
    3. Add a `CallbackNumber` variable.
    4. Add a `CallerPhoneNumber` variable.
    5. Add a `contactRequestId` variable.
    6. Add a `SlotHour` variable.
3. To store a formula for calculating a scheduled callback, in the Manager tab, add a formula with the API name `ScheduledDateTime`.
    1. For Data Type, select Date/Time.
    2. Enter a formula to calculate a time option for a scheduled callback. For example: `{!$Flow.CurrentDateTime} + (VALUE({!SlotHour}) / 24)`.
4. To store a Salesforce Voice Call record ID in the recordId flow variable and store the incoming caller’s phone number in the CallerPhoneNumber variable, add a Get Records action to the flow.
    
    1. In the Object field, select Voice Call.
    2. Add a condition where Voice Call ID equals recordId.
        
        ![In the Get Records action, voice call is the object. Filter voice call records where all conditions are met and voice call ID equals recordId](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_getvc.png)
    3. For How Many Records to Store, select **Only the first record**.
    
    1. For How to Store Record Data, select **Choose fields and assign values (advanced)**.
    2. For Where to Store Field Values, select **In separate variables**.
    3. In the Field field enter FromPhoneNumber, and in the Variable field enter CallerPhoneNumber.
5. To associate the Voice Call with a specific contact and store a name in the CallerName variable, add another Get Records action to the flow.
    1. In the Object field, select Contact.
    2. Add a condition where Business Phone equals CallerPhoneNumber.
        
        ![Get records action for a Contact where Business Phone equals CallerPhoneNumber](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_get_contact.png)
    3. For How Many Records to Store, select **Only the first record**.
    4. For How to Store Record Data, select **Choose fields and assign values (advanced)**.
    5. For Where to Store Field Values, select **In separate variables**.
    6. In the Field field enter FirstName, and in the Variable field enter CallerName.
6. To welcome callers, add a Play Prompt action with a greeting.
    1. In the Record ID Variable field, enter {!recordId}.
    2. For Prompt Type, select **Message** to enter text read by an AI Voice Profile. Or, to use a prerecorded prompt, select **Media**.
    3. To optionally personalize the greeting, use the CallerName variable in the message.
        
        ![Play Prompt action with a message that greets the customer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_welcome.png)
7. Optionally, to check queue status, add a Check Availability for Routing action.
    1. Select the Service Channel that supports voice calls, and Check Availability for Queue.
    2. Choose **Select Queue**, and select the queue that the call would get routed to.
    3. For Return Output, select **Return all**.
8. To share the estimated wait time and prompt callers to choose whether to request a callback or wait in a queue, add a Play Prompt action.
    1. In the Record ID Variable field, enter `{!recordId}`.
    2. For Prompt Type, select **Message** to enter text read by an AI Voice Profile. Or, to use a prerecorded prompt, select **Media**. As an example, your prompt can instruct callers to press 1 to stay in a queue or press 2 to request a callback.
        
        ![The Play Prompt action configured so that a prompt is played that gives the customer an option to get a callback](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_playprompt.png)
    3. In Response Details, turn on **User Response Settings**. Enter Dual-Tone-Multi-Frequency (DTMF) Response Values that match the instructions from your prompt.
        
        ![In Response Details, DTMF response values are set to 1 and 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_playprompt_response.png)
9. Add a Decision action.
    1. Add outcomes that correspond to outputs from the Play Prompt Action. For example, add a Queue option where the Dual-Tone-Multi-Frequency value equals 1 and a Callback option where the Dual-Tone-Multi-Frequency value equals 2.
    2. For each Outcome, in the Resource field, search for Outputs, select the Play Prompt action where you asked for a user response, and then select Dual Tone Multi-Frequency.
        
        ![In the Decision action, Define Manually is selected, and Outcome Details are added for a Queue option and a Callback option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_decision.png)
10. For the Queue option, add a Route Work action to route the Voice call to a queue.
11. For the Callback option, you can optionally add logic to confirm the callback number and give the customer the option to set a new callback number that’s different from the one they called with. Then you set the callback number by using an Assignment action.
    
    ![A section of an Omni-Channel flow that contains logic to confirm the callback number and give the customer the option to set a new callback number that’s different from the one they called with.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_number_options.png)
    
    For a simplified example, add an Assignment action. In the Variable field, enter CallbackNumber. In the Value field, enter CallerPhoneNumber.
12. To get a scheduled callback time from the customer, add a Play Prompt action. In this example, we provide callback time slots.
    
    1. In the Record ID Variable field, enter {!recordId}.
    2. For Prompt Type, select **Message** to enter text read by an AI Voice Profile. Or, to use a prerecorded prompt, select **Media**. Ask the caller to select their preferred callback timing slot.
    3. In Response Details, turn on **User Response Settings**. Enter Dual-Tone-Multi-Frequency (DTMF) Response Values that match the instructions from your prompt.
    
    ![A Play Prompt action that asks a customer to press a number for callback scheduling, for example 1 for one hour from now, 2 for 2 hours from now.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_timing.png)
13. To set the value of the SlotHour variable, add an Assignment action. In the Variable field, enter SlotHour. In the Value field, search for Outputs from the Play Prompt action where you asked for users to select a time slot, and select Dual-Tone Multi-Frequency.
14. To create a Contact Request object and associate callback information with it, add a Create Records action.
    
    1. Select Manually for How to set record field values.
    2. Select Contact Request as the object.
    3. To set values for the Contact Request fields, make selections in the Set Field Values section. See next steps for details.
    4. (Required) To mark the contact request as a callback, add the Is Callback field and set the value to True.
    5. (Required) To set a phone number for the callback, add the Preferred Phone Number field and set its value to CallbackNumber.
    6. (Required) To relate the contact request to the voice call, search for WhatId and add the Related To ID field, which represents the WhatId. Set its value to `recordId`.
    7. (Optional) To specify the service channel that handles callbacks, add the Preferred Channel field and set the value to the service channel that you created for voice calls.
    8. (Optional) To specify the number of callback attempts and delays between callback attempts, add the Available Callback Attempts and Delay Between Callback Attempts fields and set their values. The maximum callback attempts value is 5. The maximum delays between callback attempts value is 10,080 minutes (7 days). If you don’t set a number of callback attempts, the customer receives one callback attempt only with no callback retries.
    9. (Optional) To give the rep time to gather context and preview the contact request details before clicking to dial the outbound call to the customer, add the isPreviewCallback field and set the value to True. Without this field set to true, Omni-Channel dials the call automatically after it routes the contact request and the rep accepts it.
    
    ![In the Create Records action, for a contact request object, multiple fields and their values are set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callbacks_create_records.png)
15. To route the callback at the specified time, add a Route Work action.
    1. In the How Many Work Records to Route field, select **Single**.
    2. In the Record ID Variable field, enter `{!ContactRequestId}`.
    3. Select the service channel that routes contact requests.
    4. In the Route To field, select a destination.
        
        ![In the Route Work action, route a single record with the variable contactRequestId to a channel and queue](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callback_routework.png)
    5. To schedule the callback at the time slot that the customer requested, select **Schedule work item routing**. Then select **Schedule a date and time** and enter {!ScheduledDateTime}.
        
        ![Schedule work item routing for a date and time using a variable called ScheduledDateTime.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_callbacks_schedule_route.png)
16. To let the customer know that their callback request is processed, add a Play Prompt action with a message telling the customer that someone will return their call.
17. To end the call, add an End Call action.
18. Save and activate the Omni-Channel flow.
19. To link the Omni-Channel flow to the claimed phone number, from Setup, in the Quick Find box, enter Communication Channels, and then select **Communication Channels**.
20. In the **All Channels** tab, go to the channel you want to manage and click to see its details.
21. In the Omni-Channel Routing section, click **Edit**.
22. In the Routing Type field, select Omni-Flow. In the Flow Definition field, select the Omni-Channel flow that you created. Select a fallback queue.
23. Save your work.

## Configure Related Records

Salesforce creates the outbound callback’s Voice Call record with Contact Request ID set as the RelatedRecord ID. Don’t manually set the RelatedRecord ID to another value.

To allow reps to access the related contact request from an outbound callback voice call record, in Setup, go to Object Manager. Edit the Voice Call object’s page layout to include the Related Record field.

#### See Also

- [Let Customers Create Contact Requests](https://help.salesforce.com/s/articleView?id=service.contact_request.htm&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baf9d7f710fe5b1b553cbfa7bd700a99e846ed1c88391c9e07b8ed8b43be8f57
title: Include Custom SIP Headers and REFER Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_sip_headers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_sip_headers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 821add8df5fa8fca6e22a5cefb501effa6fe4f52751e0357c9fdb8b0cb9b0730
description: Increase the amount of information passed with SIP requests with custom SIP X-headers and handle disconnects more gracefully with SIP REFER.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Include Custom SIP Headers and REFER Support

Increase the amount of information passed with SIP requests with custom SIP X-headers and handle disconnects more gracefully with SIP REFER.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions, and <a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">Salesforce Voice add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d50402e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50402e73 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50402e73 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Before you begin, work with your SIP partner to make sure that their SIP requests include X-headers or custom headers that you can reference in your flows. To use SIP REFER, check that your partner supports this protocol for disconnects.

To start, turn on a setting to capture custom SIP headers on inbound calls and pass rich contextual data such as customer intent, language preference, or authentication information to Agentforce Voice. To handle disconnects when escalating to a rep, set the disconnect method to SIP REFER in the escalation flow. To handle any other type of non-escalation disconnects, such as agent auto hangup or agent session termination due to no customer response, set the disconnect method to SIP REFER in the fallback flow. In both disconnect scenarios, the Session Border Controller (SBC) or telephony platform redirects the call to a URI using the Refer To URI response header. You can also choose to set the disconnect method to SIP BYE if needed.

## Custom Headers and SIP REFER Considerations

- Custom X-header values have a maximum length of 255. This limit doesn’t apply to X-SF headers such as X-SF-Token.
- The maximum number of custom SIP headers is based on the limit of [custom fields allowed per object](https://help.salesforce.com/s/articleView?id=platform.custom_field_allocations.htm&language=en_US) for the Voice Call Session Data object. Standard fields and X-SF headers don’t count towards that limit.
- Salesforce receives header values that are sent in a SIP INVITE and returns them in a response. You can update a header value in a flow so the response value differs. To not return a header, set the field value to null. For an example of custom SIP headers, see the _Example SIP Invite and SIP REFER with Custom Headers_ section.
- If you use SIP REFER, you must set a Refer to URI value in the VoiceCallSessionData object.
- SIP header values must adhere to the standard SIP protocol. To control custom headers through VoiceCallSessionData fields, make sure that field values use appropriate syntax. See [VoiceCallSessionData](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecallsessiondata.htm) for syntax guidance and examples.

## Turn on the Include Custom SIP Headers and REFER Support Setting

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)

Tip Because returning inbound headers changes system behavior, configure and test this feature in a sandbox environment before enabling this setting in production.

1. From Setup, in the Quick Find box, enter Agentforce Voice, and then select **Agentforce Voice Setup**.
2. Under Setup Steps in the Agentforce Voice Setup page, select the SIP / Dynamic Routing tab.
3. Turn on **Include Custom SIP Headers and REFER Support**.
    
    The setting takes effect within five to ten minutes.

## Create Custom Fields for Voice Call Session Data

Optionally, to send custom headers in the REFER or BYE request, create custom fields on the Voice Call Session Data object. Salesforce passes Voice Call Session Data standard fields and custom field values as SIP headers in requests. For custom fields, `X_Account_ID__c` becomes `X-Account-ID` as a header, replacing underscores with hyphens. See [Create a Custom Field](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US) for more information.

You don’t need to create custom fields to send X-SF headers such as `X-SF-Token` or to send standard fields in the Voice Call Session Data object as headers.

## Edit the Escalation Flow

Edit the outbound Omni-Channel flow that routes your agent’s conversations to another destination, such as a service rep, queue, or different agent. Use this flow to select the protocol for disconnects and any custom headers you want to send with SIP requests.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. To open your escalation flow in Flow Builder, select it.
3. Make sure that the flow has a recordId input variable that stores the Voice call record ID. The data type is Text, and the variable is **Available for input**. Create this variable if it doesn’t exist.
4. Optionally, add a Get Records element to get data from Voice Call records for use in a SIP REFER request in the next step.
    
    For example, store the To Phone Number value in a variable for use in the SIP Referred By Info value.
5. To update fields in the session’s Voice Call Session Data record, add an Update Records element. Each Voice Call Session Data record temporarily stores session metadata, including custom SIP headers.
    
    1. For How to Find Records to Update and Set Their Values, select **Specify conditions to identify records, and set fields individually**.
    2. For Object, select **Voice Call Session Data**.
    3. For Condition Requirements to Update Records, specify All Conditions are Met (AND) Voice Call ID Equals recordId.
    4. To handle disconnects using SIP REFER for situations where an escalation from an agent to another destination fails, set the SIP Disconnect Method field to SIP\_REFER. Set the SIP Refer to URI field to your preferred SIP refer URI value, where the call should be sent. We also recommend setting the SIP Referred By Info field to identify the user or entity that initiated the call transfer. To handle disconnects during an escalation with SIP BYE instead, leave SIP Disconnect Method to its default value, SIP\_BYE.
        
        For more information about available fields, see [VoiceCallSessionData](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecallsessiondata.htm).
    5. Optionally, set custom headers or update header values to send information back to the SBC or telephony platform in the REFER or BYE request.
        
        Salesforce passes Voice Call Session Data field values as SIP headers in requests. For custom fields, `X_Account_ID__c` becomes `X-Account-ID` as a header. To prevent headers from being included in requests, set the field value to null (blank).
    
    ![Update Records element in Flow Builder showing Voice Call Session Data fields, including SIP Disconnect Method set to SIP\_REFER, SIP Refer to URI, SIP Referred By Info, and a custom X-Account-ID field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_sip_headers_update_records.png)

## Create a Fallback Flow

To handle situations where a call between an agent and customer gets disconnected, such as when a customer stops talking for an extended period (semantic hangup), when an agent abruptly ends the session due to an issue, or if there’s a disconnect during escalation, create a fallback autolaunched flow. Use this flow to select the SIP protocol and any custom headers you want to send in case of a disconnect.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow** and create an autolaunched flow. To avoid additional routing, don’t use an Omni-Channel flow for this step.
3. Create an input variable that stores the Voice call record ID. Name the variable recordId, set the data type to Text, select **Available for input**, and then click **Done**.
4. Add an Update Records element to update Voice Call Session Data fields.
    1. For How to Find Records to Update and Set Their Values, select **Specify conditions to identify records, and set fields individually**.
    2. For Object, select **Voice Call Session Data**.
    3. For Condition Requirements to Update Records, specify All Conditions are Met (AND) Voice Call ID Equals recordId.
    4. To handle disconnects using SIP REFER, set the SIP Disconnect Method field to SIP\_REFER. Set the SIP Refer to URI field to your preferred SIP refer URI value, where the call should be sent. We also recommend setting the SIP Referred By Info field to identify the user or entity that initiated the call transfer. To handle disconnects during an escalation with SIP BYE instead, leave SIP Disconnect Method to its default value, SIP\_BYE.
        
        For more information about available fields, see [VoiceCallSessionData](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecallsessiondata.htm).
    5. Optionally, set custom headers or update header values to send information back to the SBC or telephony platform in the REFER or BYE request.
        
        Salesforce passes Voice Call Session Data field values as SIP headers in requests. For custom fields, `X_Account_ID__c` becomes `X-Account-ID` as a header. To prevent headers from being included, set their field value to null (blank).

## Update the Inbound Flow

To specify the fallback autolaunched flow, update the inbound Omni-Channel flow for the agent. Salesforce uses the Fallback Flow API Name of the Voice Call Session Data record to identify the fallback flow.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. To open the inbound Omni-Channel flow in Flow Builder, select it.
3. Add an Update Records element to update Voice Call Session Data. Set the Fallback Flow API Name field to the API name of the fallback flow that you created previously.
    
    If you don’t specify a fallback flow, in case of a disconnect, Salesforce sends SIP\_BYE as the disconnect method and no custom headers.

After testing incoming calls in your sandbox, repeat the steps in this article to turn on the setting and configure flows in production.

## Example SIP Invite and SIP REFER with Custom Headers

SIP invite example, showing X-SF headers for authentication. Custom headers don’t require this authentication mechanism. You can use UUI or IP-based authentication instead. See [Configure Inbound Call Transfers When Using SIP](https://help.salesforce.com/s/articleView?id=ai.telephony_configure_inbound_call_transfers_sip.htm&release=264.0.0&type=5 "To illustrate how to configure inbound call transfers that happen via SIP, this topic describes how to accomplish these tasks with Genesys.").

```
INVITE sip:+917013477475@35.166.137.171:5060;user=phone SIP/2.0
Via: SIP/2.0/UDP 52.206.217.185:5060;branch=z9hG4bK-460332-1-0
From: <sip:+919063417882@52.206.217.185:8100>;tag=460332SIPpTag091
To: <sip:+13528716543@35.166.137.171:5060>
Call-ID: 1-460332@172.31.31.64
CSeq: 1 INVITE
Max-Forwards: 68
Allow: INVITE,ACK,CANCEL,BYE,REGISTER,REFER,INFO,SUBSCRIBE,NOTIFY,PRACK,UPDATE,OPTIONS,MESSAGE,PUBLISH
Contact: <sip:+919063417882@52.206.217.185:5060>
X-SF-Org-Id: 00DQZ00000CDKQD
X-SF-Scrt2-Domain: thb-iva-relay-api51610.sfdc-ckzqgc.svc.sfdcfc.net
X-Company: 9c2e7b41-5f8a-4d3c-a672-1b9e4f6d2a38
x-inin-cnv: testing-custom-fields
X-Test: abcd1
X-Test2: example-string
User-To-User: 0048656c6c6f;encoding=hex
User-Agent: SIPp/3.7.3
Supported: timer,replaces
Session-Expires: 1800
Min-SE: 90
Content-Disposition: session; handling=required
Content-Type: application/sdp
Content-Length:  241

v=0
o=Sonus_UAC 766921 166077 IN IP4 52.206.217.185
s=SIP Media Capabilities
c=IN IP4 52.206.217.185
t=0 0
m=audio 1114 RTP/AVP 0 101
a=rtpmap:0 PCMU/8000
a=rtpmap:101 telephone-event/8000
a=fmtp:101 0-15
a=sendrecv
a=maxptime:20
```

SIP REFER example:

```
REFER sip:+919063417882@52.206.217.185:5060 SIP/2.0
Via: SIP/2.0/UDP 35.166.137.171:5060;branch=z9hG4bK00Bb5c833b08986983e
From: <sip:+13528716543@35.166.137.171:5060>;tag=gK00b57e50
To: <sip:+919063417882@52.206.217.185:8100>;tag=460332SIPpTag091
Call-ID: 1-460332@172.31.31.64
CSeq: 694619 REFER
Max-Forwards: 69
Allow: INVITE,ACK,CANCEL,BYE,REGISTER,REFER,INFO,SUBSCRIBE,NOTIFY,PRACK,UPDATE,OPTIONS,MESSAGE,PUBLISH
Contact: <sip:+917013477475@35.166.137.171:5060>
Refer-To: <sip:9993101999@52.206.217.185:5060>
Referred-By: <sip:salesforce@52.206.217.185:5060;transport=udp>
X-SF-Reason: HANDOFF; Call transfer to human agent
User-to-User: 0048656c6c6f;encoding=hex
X-Test: abcd1
X-Test2: example-string
x-inin-cnv: testing-custom-fields
Content-Length: 0
```

#### See Also

- [Transfer Conversations from an Agent with an Omni-Channel Flow](https://help.salesforce.com/s/articleView?id=ai.service_agent_escalation.htm&release=264.0.0&type=5 "When an agent encounters conversations that it can’t resolve, it uses the Escalation subagent to escalate the conversation. In the new Agentforce Builder, you can also run the Escalation subagent using the escalate utility function in Agent Script. Escalation and transferring works differently depending on the agent type and channel. You can customize the experience that customers receive when transferring isn’t possible.")
- [Configure Inbound Call Transfers When Using SIP](https://help.salesforce.com/s/articleView?id=ai.telephony_configure_inbound_call_transfers_sip.htm&release=264.0.0&type=5 "To illustrate how to configure inbound call transfers that happen via SIP, this topic describes how to accomplish these tasks with Genesys.")
- [_Salesforce Object Reference:_ VoiceCallSessionData](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecallsessiondata.htm)
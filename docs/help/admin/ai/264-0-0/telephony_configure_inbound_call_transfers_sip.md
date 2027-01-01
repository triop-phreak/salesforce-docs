---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82bb686b09144cd076bb75fdd59f3ac60875894139fa8c0efdfe5e382f623878
title: Configure Inbound Call Transfers When Using SIP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/telephony_configure_inbound_call_transfers_sip.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.telephony_configure_inbound_call_transfers_sip.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fc60cc8af70d17b0cf1d9e5c3eeafdddc9780f03815a41e7d2e78e586cc6b4e
description: To illustrate how to configure inbound call transfers that happen via SIP, this topic describes how to accomplish these tasks with Genesys.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Configure Inbound Call Transfers When Using SIP

To illustrate how to configure inbound call transfers that happen via SIP, this topic describes how to accomplish these tasks with Genesys.

## Create the Voice Call Record Using the voiceCalls Telephony Integration API

To create the voice call record, use the voiceCalls Telephony Integration API.

For more information about the API, see [voiceCalls Telephony Integration API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm). Set these request parameters as needed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197792e63">Request Parameter</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197792e66">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Request Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e63 "><code>to</code></td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e66 ">The contact center inbound number that the customer dials.</td>

            </tr>
            <tr class="">
              <td data-label="Request Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e63 "><code>from</code></td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e66 ">The customer’s phone number. For Genesys, you can use the data variable
                <code>Call.Ani</code>.
              </td>

            </tr>
            <tr class="">
              <td data-label="Request Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e63 "><code>callcenterApiName </code></td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e66 ">The API name of the contact center created in Salesforce and associated with the
                voice call record.</td>

            </tr>
            <tr class="">
              <td data-label="Request Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e63 "><code>scrtBaseUrl</code></td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e66 ">
                <p>The SCRT2 URL for the org. </p>
                <p>Format: </p>
                <p><kbd>&lt;org_domain&gt;</kbd>.my.salesforce-scrt.com/telephony/v1</p>
                <p style="margin-bottom:0;">Example: <kbd>mycompany.my.salesforce-scrt.com/telephony/v1</kbd></p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Request Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e63 "><code>orgId</code></td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e66 ">
                <p>The 15-digit ID of the Salesforce org.</p>
                <p>Format: <kbd>&lt;Salesforce_org_ID&gt;</kbd></p>
                <p style="margin-bottom:0;">Example: <kbd>00XXXXX00000QMC</kbd></p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Request Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e63 "><code>callAttributes</code></td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e66 ">
                <p>Other attributes to include in the voice call record, where each key-value pair
                  corresponds to a standard or custom field and its values. </p>
                <p>Format:
                  {'<kbd>&lt;field_name&gt;</kbd>':'<kbd>&lt;field_value&gt;</kbd>'}</p>
                <p style="margin-bottom:0;">Example of a Department custom field:
                  <kbd>{'Department__c':'Support'}</kbd>
                </p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Request Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e63 "><code>vendorCallKey</code></td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e66 ">A unique key that identifies the voice call record within the telephony system. For
                example, this value is the contact ID in Amazon Connect. To get the call key for Genesys,
                use the Genesys interaction ID data variable <code>Call.ConversationId</code>.</td>

            </tr>
          </tbody>
        </table>

## UUI Header or X-SF X-Headers for a SIP Trunk

When Salesforce receives a SIP invite, it receives the UUI header that contains parameter settings. Set the UUI header with your Salesforce org ID, domain, partner voice call ID, JWT token, and any other required inbound flow parameters. Alternatively, if you have custom SIP headers enabled, include X-headers in the SIP invite to send Salesforce org ID, domain, partner voice call ID, JWT token, and any other required inbound flow parameters. If you send the org ID through the X-SF-Org-Id X-Header, use X-headers for the rest of this information instead of the UUI header.

Specify these parameters in the UUI header or in X-headers. A SIP header can have a maximum of 1,024 characters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197792e233">UUI Parameter</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197792e236">Description</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197792e239">Max Length</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197792e242">Alternative X-Header</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="UUI Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e233 "><code>orgId</code></td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e236 ">
                <p>Format: <kbd>&lt;Salesforce org ID&gt;</kbd></p>
                <p>String. Required if a token isn’t provided. Custom header. The 15-character ID of the
                  Salesforce org. </p>
                <p>If you provide a token, <code>orgid</code> is optional. We can derive the
                  <code>orgId</code> from the token.
                </p>
                <p style="margin-bottom:0;">Example: <kbd>00DZ70000000XXX</kbd></p>
              </td>

              <td data-label="Max Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e239 ">15 characters</td>

              <td data-label="Alternative X-Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e242 ">X-SF-Org-Id</td>

            </tr>
            <tr class="">
              <td data-label="UUI Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e233 "><code>scrt2Domain</code></td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e236 ">
                <p>Format: <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&amp;language=en_US" target="_blank">&lt;my_domain&gt;</a>.salesforce-scrt.com </p>
                <p>String. Required. Custom header. The unique Salesforce domain in the format. Exclude
                  https://. This value can be different for sandbox and production instances.</p>
                <p style="margin-bottom:0;">Example: <kbd>mycompanyname.my.salesforce-scrt.com</kbd></p>
              </td>

              <td data-label="Max Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e239 ">128 bytes</td>

              <td data-label="Alternative X-Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e242 ">X-SF-Scrt2-Domain</td>

            </tr>
            <tr class="">
              <td data-label="UUI Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e233 "><code>token</code></td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e236 ">
                <p>String. Required. The encrypted key used for authentication. The runtime authentication
                  requires a JSON Web Token (JWT). The token length can change as we adopt other encryption
                  algorithms. A SIP header can have a maximum of 1,024 characters. </p>
                <p>If your telephony provider reuses tokens across multiple calls, to prevent
                  authentication from failing too soon, set the JWT token expiration to the maximum, 24
                  hours. If the public key or JWT expires before the request is sent, the SIP transfer
                  fails.</p>
                <p>When constructing the JSON claims set for the JWT, you can use these parameters:</p>
                <ul>
                  <li>
                    <p><code>iat</code>—The issued-at time (iat) is the time since the Unix epoch when
                      the JWT token was issued, expressed as the number of seconds since
                      1970-01-01T0:0:0Z.</p>
                  </li>

                  <li>
                    <p><code>iss</code>—The issuer is the 15-digit Salesforce org ID where you registered
                      the certificate.</p>
                  </li>

                  <li>
                    <p><code>sub</code>—The subject must contain the Salesforce Call Center API Name. If
                      you’re a non-Salesforce Voice with Telephony Providers customer, including an Open CTI
                      customer, exclude this <code>sub</code> parameter. </p>
                  </li>

                  <li>
                    <p><code>exp</code>—The expiration time of the assertion, expressed as the number of
                      seconds since 1970-01-01T0:0:0Z, measured in UTC. The expiration time must be set within
                      24 hours of issuance.</p>
                  </li>

                </ul>
                <p>Sample JSON claim set for a Salesforce Voice with Telephony Providers customer: </p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"iat": 1756767613,
"exp": 1756854000,
"iss": "00DHs00000XXXXX",
"sub": "scv4cc1"
}</code></pre>
                <p>Sample JSON claim set for a non-Salesforce Voice with Telephony Providers customer:</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"iat": 1756767613,
"exp": 1756854000,
"iss": "00DHs00000XXXXX"
}</code></pre>
              </td>

              <td data-label="Max Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e239 ">No max limit</td>

              <td data-label="Alternative X-Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e242 ">X-SF-Token</td>

            </tr>
            <tr class="">
              <td data-label="UUI Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e233 "><code>callId</code></td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e236 ">
                <p>Format: <kbd>&lt;voice_call_record_id&gt;</kbd></p>
                <p style="margin-bottom:0;">String. Optional. This field is for Salesforce Voice with Telephony Providers customers
                  only. Custom header. The 18-character Salesforce VoiceCall record ID that <a href="https://help.salesforce.com/s/articleView?id=ai.agent_connect_related_voice_calls_sip.htm&amp;language=en_US" target="_blank">links the agent-customer conversation with the
                    rep-customer conversation</a>, providing full call history visibility.</p>
              </td>

              <td data-label="Max Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e239 ">18 characters</td>

              <td data-label="Alternative X-Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e242 ">X-SF-Call-Id</td>

            </tr>
            <tr class="">
              <td data-label="UUI Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e233 "><code>transactionId</code></td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e236 ">
                <p>Format: <kbd>&lt;unique_id&gt;</kbd></p>
                <p>String. Optional. Custom header. A unique ID of any length used to provide more context,
                  like customer information, to the Omni-Channel flow. The flow uses this information to
                  route the call or update related records in Salesforce. This parameter is typically used
                  when integrating Agentforce Voice without being a Salesforce Voice with Telephony
                  Providers customer. </p>
                <p style="margin-bottom:0;">Example: <kbd>order-2026-0122-5489</kbd></p>
              </td>

              <td data-label="Max Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e239 ">No max length</td>

              <td data-label="Alternative X-Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d197792e242 ">X-SF-Transaction-Id</td>

            </tr>
          </tbody>
        </table>

Sample UUI header:

```
{
"orgId": "00XX70000000XXX",
"scrt2Domain": "mycompanyname.my.salesforce-scrt.com",
"token" : "adbcdefgsdfsdJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiIwMERTQjAwMD[THIS IS A SAMPLE TOKEN]5h AwZFBWR2ciLCJzdWIiOiJhc2FzaXBvcmczc2RiMyIsImV4cCI6MTc2OTcxOTcyOSwiaWF0IjoxNzY5NzE2MTI5LCJqdGkiOiI5OGE1YjcyZS1mOTFhLTQzMmItYjUwYy05Nzg[THIS IS A SAMPLE TOKEN]3847ufpawiu4f3hapwu93gbpawiu3hrao283938w4t34t m_HWOZDjb82UObqk_nR_6IhvDB7JA5v3Ov2icmZsR3NgT_uaweiur3h498rh2334984htg34o[THIS IS A SAMPLE TOKEN]3948 4VoFjDsie6N9lAlc0fZgdnT_j89mMl4rFaSNY9m",
"callId": "50130000009xYZ1AAM",
"transactionId": "order-2026-0122-5489"
}
```

Sample X-headers:

```
{
"X-SF-Org-Id": "00XX70000000XXX",
"X-SF-Scrt2-Domain": "mycompanyname.my.salesforce-scrt.com",
"X-SF-Token": "adbcdefgsdfsdJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiIwMERTQjAwMD[THIS IS A SAMPLE TOKEN]5h AwZFBWR2ciLCJzdWIiOiJhc2FzaXBvcmczc2RiMyIsImV4cCI6MTc2OTcxOTcyOSwiaWF0IjoxNzY5NzE2MTI5LCJqdGkiOiI5OGE1YjcyZS1mOTFhLTQzMmItYjUwYy05Nzg[THIS IS A SAMPLE TOKEN]3847ufpawiu4f3hapwu93gbpawiu3hrao283938w4t34t m_HWOZDjb82UObqk_nR_6IhvDB7JA5v3Ov2icmZsR3NgT_uaweiur3h498rh2334984htg34o[THIS IS A SAMPLE TOKEN]3948 4VoFjDsie6N9lAlc0fZgdnT_j89mMl4rFaSNY9m",
"X-SF-Call-Id": "50130000009xYZ1AAM",
"X-SF-Transaction-Id": "order-2026-0122-5489"
}
```

When Salesforce receives a SIP invite, it receives the UUI header or X-headers that contain these parameter settings. When the SIP transfer executes, the callId and transactionId variables pass to Salesforce. Use these variables in the Omni-Channel inbound flow to update data related to the voice call. To use this UUI header or X-header information in an Omni-Channel flow, use the transactionId and partnerVoiceCallId flow variables for the transaction and call IDs, respectively.

![Create a case and set fields based on input parameters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_flow_parameters.png)

## Sample Genesys Inbound Flow

To illustrate how to configure the telephony system, review the steps used to create this inbound flow. In this example, we create VoiceCall records, set the UUI header, and configure inbound call transfers and escalations in Genesys. While we don’t include steps to set X-headers in this example, the process is similar to setting the UUI header.

1. Procure an inbound phone number from Genesys that will trigger the Genesys inbound flow. When the customer calls your organization by using this number, the inbound flow routes the call to the Agentforce agent.
2. Install the Function Data Action in your Genesys Cloud and ensure all [required permissions](https://help.genesys.cloud/articles/requirements-for-the-data-actions-integration/) are added.
    1. In Genesys, go to **IT and Integrations** | **Integrations**, and click **Install** for Function Data Actions.
        
        ![Genesys integrations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_install_function_data_actions.png)
    2. To add an action that creates a voice call, in the Data Actions section, click **Add Action**.
    3. In the Action Name field, enter the name of the action and click **Add**.
        
        ![The Function Data Actions integration is selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_function_data_action_properties.png)
    4. Define the contract as shown here.
        
        Input contract:
        
        ```
        {
          "type": "object",
          "properties": {
            "to": {
              "type": "string"      
            },
            "from": {
                "type": "string"
            },
            "callCenterApiName": {
                "type": "string"
            },
            "scrtBaseUrl": {
                "type": "string"
            },
            "orgId": {
                "type": "string"
            },
            "privateKey": {
                "type": "string"
            },
            "callAttributes": {
                "type": "string"
            },
            "vendorCallKey": {
                "type": "string"
            }
          }
              }
        ```
        
        Output contract:
        
        ```
        {
          "type": "object",
          "properties": {
            "voiceCallId": {
               "type": "string"
            }
          }
        }
        ```
        
        ![The contracts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_function_data_action_contracts.png)
    5. To create voice calls, use [this Lambda](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_lambda_invoketelephonyintegration.htm) inside your function definition.
    6. To test the function, in the Test Menu Action, replace the new line with `\n` in your private key.
        
        ![The test settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_function_data_action_test.png)
    7. If the test is successful, publish your Function Data Action.
3. In Genesys Cloud Architect, [create an inbound flow](https://help.mypurecloud.com/articles/create-a-flow/).
    
    An inbound flow handles incoming calls to your organization’s Genesys instance. It also routes the calls to their correct destination, such as a rep, a queue, or even an Agentforce agent.
4. To turn on call transcription, add a Transcription action.
5. To turn on call recording, add an Enable Participant Recording action.
6. To greet the customer, add a Play Audio action.
7. To create the voice call record that will be transferred to the Agentforce agent, add a Call Data Action with these properties. This call outputs the voice call ID as `partnerVoiceCallId`.
    1. In the Name property, enter Call Data Action.
    2. In the Category property, select **Function Data Actions**.
    3. Set the request parameters as needed. For a list and description of the parameters, see the "Create the Voice Call Record Using the VoiceCalls Telephony Integration API" section in [Configure Telephony Vendor Settings When Using SIP](https://help.salesforce.com/s/articleView?id=ai.telephony_vendor_settings.htm&language=en_US).
        
        ![Genesys inbound call flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_inbound_call_flow_call_data_action.png)
8. To create a voice call with the Function Data Action that you previously installed, configure the Call Data Action to output the voice call ID to a parameter with name `voiceCallId`. Create the VoiceCall record and set the VoiceCall ID for the record before you route the call.
    
    ![Genesys call data action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_action_callDataAction.png)
9. To determine what happens based on whether the creation of the voice call succeeds, fails, or times out, add a Decision action.
10. To set the UUI header parameters, add the Set UUI Data action. For a list and description of the parameters, see the "Create the Voice Call Record Using the voiceCalls Telephony Integration API" section in [Configure Telephony Vendor Settings When Using SIP](https://help.salesforce.com/s/articleView?id=ai.telephony_vendor_settings.htm&language=en_US).
    
    ![Genesys UUI header](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_action_setUuiData.png)
11. Enter the name of the action.
12. In the Outgoing UUI Data, select **For Transfers** and enter the UUI parameters in a JSON object consisting of key-value pairs. For example, enter:
    
    ```
    {
    "orgId": "00XX70000000XXX",
    "scrt2Domain": "mycompanyname.my.salesforce-scrt.com",
    “token” : ”adbcdefgsdfsdJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiIwMERTQjAwMD[THIS IS A SAMPLE TOKEN]5h AwZFBWR2ciLCJzdWIiOiJhc2FzaXBvcmczc2RiMyIsImV4cCI6MTc2OTcxOTcyOSwiaWF0IjoxNzY5NzE2MTI5LCJqdGkiOiI5OGE1YjcyZS1mOTFhLTQzMmItYjUwYy05Nzg[THIS IS A SAMPLE TOKEN]3847ufpawiu4f3hapwu93gbpawiu3hrao283938w4t34t m_HWOZDjb82UObqk_nR_6IhvDB7JA5v3Ov2icmZsR3NgT_uaweiur3h498rh2334984htg34o[THIS IS A SAMPLE TOKEN]3948 4VoFjDsie6N9lAlc0fZgdnT_j89mMl4rFaSNY9m”,
    "callId": "50130000009xYZ1AAM",
    "transactionId": "order-2026-0122-5489”
    }
    ```
    
    Select the User-to-User option. If you have multiple environments, such as development and test environments, add a UUI Data action for each environment.
13. To route inbound calls to the agent, add a Transfer to Number action. For the number, specify the SIP address that you specified when [creating the messaging channel for Agentforce Voice](https://help.salesforce.com/s/articleView?id=ai.agent_voice_channel.htm&language=en_US). Although the address isn’t an actual phone number, the value must be in the E.164 phone number format.
    
    When we send a SIP invite with the Transfer to Number action, we send the UUI header that contains the UUI parameter settings. This action triggers the channel’s Omni-Channel flow, which routes the call to the Agentforce agent defined in the flow.
    
    ![Transfer to Number action settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_action_transferToNumber.png)
14. To notify the customer that you’re routing them to an Agentforce agent, add a Play Audio action or use the Transfer to Number properties. For the Transfer to Number properties, enter pre-transfer and failed transfer audio.
15. To route the call to the escalation flow when the Agentforce agent disconnects, add a Set Post-Flow action. Set the Target field to Caller.
    
    ![Set Post Flow action settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_action_setPostFlow.png)
16. Add a Disconnect action at the end of the flow.
    
    ![Disconnect action settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/genesys_action_disconnect.png)
17. Save, validate, and then publish the flow.

Add call routing in Genesys Admin to route calls using this flow. To learn how to configure the telephony system to handle call escalations from the agent to a rep, see [Configure Telephony Vendor Settings for Call Routing and Escalation](https://help.salesforce.com/s/articleView?id=ai.telephony_vendor_settings.htm&language=en_US).

For information about Genesys flows and Function data actions, see:

- Genesys Help: [Work with inbound flows](https://help.genesys.cloud/articles/work-with-inbound-call-flows/)
- Genesys Help: [About the Genesys Cloud Function data actions integration](https://help.genesys.cloud/articles/about-the-genesys-cloud-function-data-actions-integration/)
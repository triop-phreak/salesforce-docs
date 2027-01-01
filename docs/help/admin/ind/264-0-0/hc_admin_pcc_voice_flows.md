---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 042ec6a3ed964c2b120099b07e13d9f22b69191626d98a072c56430f196500c2
title: Review Health Cloud Contact Center Assistant Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_voice_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_voice_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 426e66693e8bea13c7f1951a9e0723413cb654aae54d4a635003bce1a23f45db
description: To have the Health Contact Center Assistant agent create cases after each interaction, review and activate prebuilt flows. Update the phone number in the Wrap Up Voice Call flow, update the channel name in the Wrap Up Messaging Session flow, and confirm the Link Verified Account to Engagement flow matches your org's setup.
products:
  - Health
release: "264"
---
# Review Health Cloud Contact Center Assistant Flows

To have the Health Contact Center Assistant agent create cases after each interaction, review and activate prebuilt flows. Update the phone number in the Wrap Up Voice Call flow, update the channel name in the Wrap Up Messaging Session flow, and confirm the Link Verified Account to Engagement flow matches your org's setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117781e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117781e68 ">To edit and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117781e68 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

The Health Contact Center Assistant agent uses prebuilt Salesforce flows to complete interactions. Wrap Up Voice Call creates a case when a voice call ends. Wrap Up Messaging Session creates a case when a messaging session ends. Link Verified Account to Engagement associates a verified customer identity with the interaction record.

1. Update the phone number in the Wrap Up Voice Call flow.
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Click **Wrap Up Voice Call**.
    3. On the flow canvas, click the **Start** element, and then select **Edit Element**.
    4. Update the phone number to match the Salesforce Voice phone number that your reps use for voice calls.
    5. Save the flow. If prompted, save your changes as a new version.
2. Update the channel name in the Wrap Up Messaging Session flow.
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Click **Wrap Up Messaging Session**.
    3. On the flow canvas, click the **Start** element, and then select **Edit Element**.
    4. Update the channel name to match the messaging channel that your reps use for member conversations.
    5. Save the flow. If prompted, save your changes as a new version.
3. Configure the sender for case notification emails.
    
    For the Send Email action in the Wrap Up Voice Call and Wrap Up Messaging Session flows, confirm that either the [Automated Process User Email Address](https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_reverification_set_up_automated_process_user_email_address.htm&language=en_US) is configured in Process Automation Settings, or that an Org-Wide Email Address is configured as the sender.
4. Review the Link Verified Account to Engagement flow.
    
    Confirm that the flow's field references match your org's setup for verified customer identity and interaction records. If your org customizes account or engagement fields, update the flow to match.
    
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Click **Link Verified Account to Engagement**.
    3. Review each element on the canvas and confirm that the flow references the correct fields for your org. Save the flow if you make changes.
5. Activate every flow.
    
    Only one version of each flow can be active at a time. When you activate an updated version, Salesforce deactivates the previous version automatically.
    
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Click the label of the flow you want to activate: **Wrap Up Voice Call**, **Wrap Up Messaging Session**, or **Link Verified Account to Engagement**.
    3. In the button bar, click **Activate**.
    4. Repeat for the remaining flows until all three are active.
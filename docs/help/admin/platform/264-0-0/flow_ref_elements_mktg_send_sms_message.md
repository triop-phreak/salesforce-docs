---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3fabf46d023db1dd3462fcf956eef7c9d9df8c17bc21617df5162b38adb1359
title: Send SMS Marketing Flow Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_mktg_send_sms_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_sms_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 988834426aa84452ab0ed55ffc948a8adbe614a9409d34a517fb3076eef3f756
description: The Send SMS Message action element sends an SMS message from your Salesforce CMS to an audience segment. You can configure the action to track clicks and opens, send messages to your opt-in list only, and get help from Einstein for send-time optimization (STO) and identifying which clicks and opens are real.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send SMS Marketing Flow Element

The Send SMS Message action element sends an SMS message from your Salesforce CMS to an audience segment. You can configure the action to track clicks and opens, send messages to your opt-in list only, and get help from Einstein for send-time optimization (STO) and identifying which clicks and opens are real.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a></td></tr></tbody></table>

## Usage

The Send SMS Message action element is available in automation event-triggered flows, activation-triggered flows, broadcast flows, on-demand flows, and segment-triggered flows.

## Set Input Values

You select the segment from the campaign record or from the flow’s Start element. You customize the contents of the SMS message from the campaign record.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199856e102">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199856e105">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d199856e102 ">
              <strong class="uicontrol">SMS</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199856e105 ">
              <p>The SMS message content to be sent.</p>
              <p style="margin-bottom:0;">This field is populated with the SMS
                content that was created when you created the campaign. If you remove the SMS
                message content from this field, you can select different content from your
                content workspace in your CMS.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d199856e102 ">
              <strong class="uicontrol">Sender ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199856e105 ">
              <p>The sender for the SMS message.</p>
              <p style="margin-bottom:0;">This address is configured in Unified
                Messaging Setup.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d199856e102 "><strong class="uicontrol">Send Time Attributes</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199856e105 ">
              <p>Optional. Custom data identifiers to track message sends. </p>
              <p>For each send time
                attribute, select a data source and map a field from the data source to the send
                time attribute. At send the value retrieved from the field is tracked with the
                message. </p>
              <p style="margin-bottom:0;">To set up send time attributes, see <a href="https://help.salesforce.com/s/articleView?id=mktg.um_set_up_send_time_attributes.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Send Time Attributes</a>. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d199856e102 ">
              <strong class="uicontrol">Track Clicks</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199856e105 ">Optional. If enabled, the flow tracks how many times message recipients click
              links that are included in your message.</td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d199856e102 ">
              <strong class="uicontrol">Communication Subscription</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199856e105 ">Optional. If you select a communication subscription, the message is sent only
              to recipients who opt in to receiving it.</td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d199856e102 ">
              <strong class="uicontrol">Communication Subscription Channel Type ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199856e105 ">The ID of the communication subscription channel type that points to the
              communication subscription.</td>

          </tr>
        </tbody>
      </table>

## Usage

The SMS message is sent based on the schedule configured in the Start element. If there are multiple Send SMS Message elements separated by Wait elements, the flow doesn’t send the SMS message until the Wait conditions are met.
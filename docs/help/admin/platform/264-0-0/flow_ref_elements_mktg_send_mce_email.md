---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14984d6e81d447758cf4195a9a760afd78f31fc4d1dc0816990c82eb50d0354a
title: Send Marketing Cloud Engagement Email Marketing Flow Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_mktg_send_mce_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_mce_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 171d02ef8e5191cf4474ad902788f6880f951e76fe4968f0f52769d8d4ad16a9
description: The Send Marketing Cloud Engagement Email action sends an email with send classifications, publication lists, and content in Marketing Cloud Engagement via segment, event-triggered, activation-triggered, or broadcast flow. You can configure the action to target Data 360 audience segments using your existing Marketing Cloud Engagement content and settings without requiring segment activation or data replication. Enable Retain send log data to keep send log information and pass it to Marketing Cloud Engagement for reporting and troubleshooting.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send Marketing Cloud Engagement Email Marketing Flow Element

The Send Marketing Cloud Engagement Email action sends an email with send classifications, publication lists, and content in Marketing Cloud Engagement via segment, event-triggered, activation-triggered, or broadcast flow. You can configure the action to target Data 360 audience segments using your existing Marketing Cloud Engagement content and settings without requiring segment activation or data replication. Enable Retain send log data to keep send log information and pass it to Marketing Cloud Engagement for reporting and troubleshooting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a></td></tr></tbody></table>

## Set Input Values

You select the segment from the campaign record or from the flow’s Start element. You can customize the contents of the email from the campaign record.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259198e93">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259198e96">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e93 ">
              <strong class="uicontrol">Select Marketing Cloud Engagement Business Unit</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e96 ">
              <p>The business unit to use for this email action.</p>
              <p style="margin-bottom:0;">This field lists business
                units that allow you to control information access and sharing. Ensure the
                business unit is in the same Data Space as the Flow.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e93 ">
              <strong class="uicontrol">Email</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e96 ">The Marketing Cloud Engagement email content to be sent.</td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e93 ">
              <strong class="uicontrol">Einstein Send Time Optimization</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e96 ">Optional. Einstein Send Time Optimization (STO) determines the best time to
              send a message. Using machine learning, Einstein predicts optimal send times so that
              a user is more likely to engage with your message. A Salesforce admin must enable
              this feature.</td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e93 ">
              <strong class="uicontrol">Send Classification</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e96 ">
              <p>The send classification profile to use while sending an email.</p>
              <p style="margin-bottom:0;">Send
                classifications define parameters for an email job in a central
                location.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e93 ">
              <strong class="uicontrol">Track Clicks</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e96 ">Optional. If enabled, the flow tracks how many times email recipients click
              links that are included in your message.</td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e93 ">
              <strong class="uicontrol">Publication List</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e96 ">The publication list that manages opt-ins and opt-outs for this send.</td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e93 ">
              <strong class="uicontrol">CC Recipients</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e96 ">The email addresses to receive CC emails.</td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e93 ">
              <strong class="uicontrol">Map Personalization Data</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e96 ">Optional. Enables you to choose data extension to personalize the
              email.</td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e93 ">
              <strong class="uicontrol">Triggered Send Data Extension</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e96 ">
              <p>A data extension for personalization.</p>
              <p style="margin-bottom:0;">The data extension used to store and
                manage data related to triggered email sends.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e93 ">
              <strong class="uicontrol">Data Extension Fields</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e96 ">Optional. If included, populates data extension fields for Email
              Personalization.</td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e93 ">
              <strong class="uicontrol">Retain send log data</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d259198e96 ">Optional. Enable to keep send log information and pass it to Marketing Cloud
              Engagement for reporting and troubleshooting.</td>

          </tr>
        </tbody>
      </table>

## Usage

The email is sent based on the schedule configured in the Start element. If there are multiple Send Marketing Cloud Engagement Email elements separated by Wait elements, the flow doesn’t send the email until the Wait conditions are met.

#### See Also

- [Data Types in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_types.htm&type=5&language=en_US)
- [Data Type Mappings Between Data 360 and Data Extensions](https://help.salesforce.com/s/articleView?id=data.c360_mapping_data_type_dc_mc.htm&type=5&language=en_US)
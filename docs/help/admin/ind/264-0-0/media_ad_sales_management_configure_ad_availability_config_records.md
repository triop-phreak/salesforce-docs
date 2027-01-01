---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9439244f793b004b8d9193d5bdb770dd56536d2ccadd14fa87df602a48716e2
title: Default Ad Availability View Configuration Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_availability_config_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a13635b62331d762a140b33a365f7f710d52598a5b7a434805b89bbb5e6948e
description: Review the list of Ad Availability View Configuration records that are provided with Advertising Sales Management and understand what each record does and how the records can be customized.
products:
  - Media
release: "264"
---
# Default Ad Availability View Configuration Records

Review the list of Ad Availability View Configuration records that are provided with Advertising Sales Management and understand what each record does and how the records can be customized.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27350e62">Configuration Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27350e65">Configuration Key</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27350e68">Business Purpose</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27350e71">Customization Options</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Configuration Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e62 ">Proposal Screen Level Config</td>

          <td data-label="Configuration Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e65 ">proposal-grid-columns</td>

          <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e68 ">Decides the list of object fields that are displayed as columns on the line item
            details table in the Proposal Line Items section of the Proposal Builder.</td>

          <td data-label="Customization Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e71 ">
            <ul>
              <li>Add and remove columns from the table</li>

              <li>Rename or change the source field of the columns in the table.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Configuration Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e62 ">Proposal Screen Level Config</td>

          <td data-label="Configuration Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e65 ">proposal-grid-rowactions</td>

          <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e68 ">Decides the list of quick actions that are available for each line item on the
            line item table in the Proposal Line Items section of the Proposal Builder.</td>

          <td data-label="Customization Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e71 ">
            <ul>
              <li>Add or remove quick actions.</li>

              <li>Rename the default quick actions</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Configuration Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e62 ">Modal Metadata</td>

          <td data-label="Configuration Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e65 ">mediaplanmodal</td>

          <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e68 ">Decides the list of sections and fields that are displayed on the New Media Plan
            modal.</td>

          <td data-label="Customization Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e71 ">
            <ul>
              <li>Add and remove sections from the modal</li>

              <li>Add and remove fields from the modal</li>

              <li>Rename fields or change the target object fields where the information provided
                in the modal is stored. </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Configuration Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e62 ">Summary Metadata</td>

          <td data-label="Configuration Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e65 ">summary</td>

          <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e68 ">Decides which fields are displayed on the Media Plan Summary component in media
            plans.</td>

          <td data-label="Customization Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e71 ">
            <ul>
              <li>Add and remove fields from the modal</li>

              <li>Rename fields or change the source object fields from which information is
                displayed on the component. </li>

            </ul>
            <p style="margin-bottom:0;">If you don’t find the Summary Metadata record, update the Summary record that was
              labeled as Media Grid Row Actions. For more information see, <a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ad_availability_summary_rec_res.htm&amp;release=264.0.0&amp;type=5" title="Update the Summary Metadata record, which was set as Media Grid Row Actions during the media cloud setup, to the correct label name and configuration type. This allows users to customize the summary component.">Update Summary Record for Ad Availability View Configuration</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Configuration Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e62 ">Rules Header DT Config</td>

          <td data-label="Configuration Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e65 ">metadataRulesHeaderDTApiName</td>

          <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e68 ">Decides which decision table to execute to find the list of object fields that
            are displayed as columns on the Ad Placements table on the Ad Placements tab of media
            plans.</td>

          <td data-label="Customization Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e71 ">Change the name of the decision table that's executed to get the list of fields
            to display on the Ad Placements tab of media plans.</td>

        </tr>
        <tr class="">
          <td data-label="Configuration Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e62 ">Media Grid Row Actions</td>

          <td data-label="Configuration Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e65 ">grid-rowactions</td>

          <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e68 ">Decides the list of quick actions that are available for each line item of media
            plans in the Ad Placements tab of the media plans.</td>

          <td data-label="Customization Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e71 ">
            <ul>
              <li>Add or remove quick actions.</li>

              <li>Rename the default quick actions</li>

            </ul>
            <p style="margin-bottom:0;">For Media Grid Row Actions, the system loads the configuration for the media
              type specified in the associated Ad Availability View Configuration record. For
              example, if a placement has a Digital media type, the system loads the Digital media
              type configuration. If a specific match doesn't exist, the system uses the default
              configuration.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Configuration Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e62 ">Side Panel Tabs Metadata</td>

          <td data-label="Configuration Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e65 ">sidepanel</td>

          <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e68 ">Decides the list of tabs that are displayed on the Line Item Configuration panel
            of media plans.</td>

          <td data-label="Customization Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e71 ">
            <ul>
              <li>Add or remove tabs from the panel.</li>

              <li>Rename tabs of the side panel.</li>

            </ul>
            <p style="margin-bottom:0;">For Side Panel Tabs Metadata, the system loads the configuration for the media
              type specified in the associated Ad Availability View Configuration record. For
              example, if a placement has a Digital media type, the system loads the Digital media
              type configuration. If a specific match doesn't exist, the system uses the default
              configuration.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Configuration Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e62 ">Line Item Details Tab Data</td>

          <td data-label="Configuration Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e65 ">sidepanel-lineitemdetails</td>

          <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e68 ">Decides the list of sections and fields that are displayed on the Line Item
            Details tab of the Line Item Configuration panel on media plans.</td>

          <td data-label="Customization Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e71 ">
            <ul>
              <li>Add and remove sections from the modal</li>

              <li>Add and remove fields from the modal</li>

              <li>Rename fields or change the target object fields where the information provided
                in the modal is stored. </li>

            </ul>
            <p style="margin-bottom:0;">For Line Item Details Tab Data, the system loads the configuration for the
              media type specified in the associated Ad Availability View Configuration record.
              For example, if a placement has a Digital media type, the system loads the Digital
              media type configuration. If a specific match doesn't exist, the system uses the
              default configuration.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Configuration Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e62 ">Targeting Advanced Config</td>

          <td data-label="Configuration Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e65 ">targeting-advanced-pref</td>

          <td data-label="Business Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e68 ">Decides whether media planners and sales reps can create expression-based
            targeting criteria for ad placements in media plans.</td>

          <td data-label="Customization Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d27350e71 ">Choose whether media planners and sales resp can add expression-based targeting
            criteria for ad placements.</td>

        </tr>
      </tbody>
    </table>
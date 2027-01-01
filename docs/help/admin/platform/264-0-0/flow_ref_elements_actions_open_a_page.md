---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19db209cbb6f928bd5ec82af83b57a0985f4ab11c9cb7c785a25d61ef210ca00
title: Open a Page Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_open_a_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_open_a_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e36721819550419aab3054c5c789a2733c69c107b8b1ed0c442785f706465bf5
description: Opens a Salesforce or external page in the user's browser during a screen flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Open a Page Action

Opens a Salesforce or external page in the user's browser during a screen flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, search for Page, and then select **Open a Page**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26752e81">Input Values</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26752e84">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d26752e81 ">
              <strong class="uicontrol">Page Type</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26752e84 ">
              <p>Required. The type of page to open. Valid values are:</p>
              <ul>
                <li>
                  <code>Salesforce Record Page</code>
                </li>

                <li>
                  <code>External Web Page</code>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Salesforce Record Page

Select this option to open a Salesforce record page within the user's browser. The fields in this section only appear when you select this option.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26752e144">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26752e147">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26752e144 ">
              <strong class="uicontrol">Record ID</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26752e147 ">
              <p style="margin-bottom:0;">Required. The ID of the record to open.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26752e144 ">
              <strong class="uicontrol">Object Name</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26752e147 ">
              <p style="margin-bottom:0;">Required. The API name of the record ID's object, for example, Account or
                Contact.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26752e144 ">
              <strong class="uicontrol">View Mode</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26752e147 ">
              <p style="margin-bottom:0;">Required. Specifies whether the user opens the page in view or edit mode. If the
                user doesn't have permission to edit the opened page, it opens in view mode.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26752e144 ">
              <strong class="uicontrol">Where to Open the Page</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26752e147 ">
              <p>Required. Specifies which type of page to open.</p>
              <ul>
                <li>
                  <code>New Browser Tab</code>
                </li>

                <li>
                  <code>New Browser Window</code>
                </li>

                <li>
                  <code>New Lightning Console Tab</code>
                  <p>This option opens the page in a new Lightning tab in the current browser tab.
                    If the current browser tab doesn't show the Lightning console, a new tab opens
                    instead.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## External Web Page

Select this option to open a Salesforce record page within the user's browser. The fields in this section appear only when you select this option.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26752e261">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26752e264">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26752e261 ">
              <strong class="uicontrol">URL</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26752e264 ">
              <p style="margin-bottom:0;">Required. The URL of the page to open.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26752e261 ">
              <strong class="uicontrol">Where to Open the Page</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26752e264 ">
              <p>Required. Specifies which type of page to open.</p>
              <ul>
                <li>
                  <code>New Browser Tab</code>
                </li>

                <li>
                  <code>New Browser Window</code>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Usage

This action is available in flows running in API version 67.0 and later.
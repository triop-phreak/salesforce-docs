---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d622d2c595200c29b4cc16259043c3abf692b110a7498fbd4211fc00e40d1ee
title: Create Order Summary Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_om_actions_create_order_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_create_order_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9b0a6672d81503172f537c7690e0ca0e883cb046d88cfbe1a4dd89486259227
description: In Salesforce Order Management, create an order summary based on an order. That order is considered the original order for the order summary. Subsequent change orders that apply to the order summary are also represented as order records.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create Order Summary Action

In Salesforce Order Management, create an order summary based on an order. That order is considered the original order for the order summary. Subsequent change orders that apply to the order summary are also represented as order records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Salesforce Order Management add-on. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **Order Management** category, and search for **Create Order Summary**.

## Set Input Values

Use values from earlier in the flow to set the inputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.006802721088434%">
          <col style="width:82.99319727891157%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38317e83">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38317e85">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e83 "><strong class="uicontrol">Order Summary Create Input</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e85 ">
              <p>This input is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_input_order_summary.htm" target="_blank">ConnectApi.OrderSummaryInputRepresentation</a>.</p>
              <p>The variable has these
                fields:</p>
              <ul>
                <li><strong class="uicontrol">businessModel</strong>—The order’s business model. It can have one
                  of these values:<a name="flow_ref_elements_om_actions_create_order_summary__businessModel_values"><!-- --></a>
                  <ul id="flow_ref_elements_om_actions_create_order_summary__businessModel_values">
                    <li>B2B</li>
                    <li>B2C</li>
                  </ul>
                </li>
                <li><strong class="uicontrol">externalReferenceIdentifier</strong>—Used to prevent duplicate
                  records. This value is case-sensitive.</li>
                <li><strong class="uicontrol">name</strong>—Order summary number to assign to the order
                  summary.</li>
                <li><strong class="uicontrol">orderId</strong>—Required. The ID of the original order to create
                  an order summary for.</li>
                <li><strong class="uicontrol">orderLifeCycleType</strong>—Specifies whether the order is managed
                  in Salesforce Order Management or by an external system. It can have one of
                  these values:<a name="flow_ref_elements_om_actions_create_order_summary__orderlifecycletypevalues"><!-- --></a>
                  <ul id="flow_ref_elements_om_actions_create_order_summary__orderlifecycletypevalues">
                    <li><kbd>MANAGED</kbd>—The order is managed in Salesforce Order
                      Management. If no value is specified, the default is
                      <kbd>MANAGED</kbd>.
                    </li>
                    <li><kbd>UNMANAGED</kbd>—The order is managed by an external
                      system.</li>
                  </ul>
                </li>
                <li><strong class="uicontrol">sourceProcess</strong>—Describes the order process creating the
                  order summary. It can have one of these values:<a name="flow_ref_elements_om_actions_create_order_summary__sourceProcess_values"><!-- --></a>
                  <ul id="flow_ref_elements_om_actions_create_order_summary__sourceProcess_values">
                    <li><kbd>OrderOnBehalf</kbd>—An Order on Behalf Of process.</li>
                    <li><kbd>Standard</kbd>—Any process other than Order on Behalf
                      Of.</li>
                  </ul>
                </li>
                <li><strong class="uicontrol">status</strong>—Status to assign to the order summary. The value
                  must match one of the picklist values on the <strong class="uicontrol">Status</strong> field
                  of the Order Summary object.</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

## Store Output Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.513134851138354%">
          <col style="width:82.48686514886164%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38317e176">Output Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38317e179">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e176 ">
              <strong class="uicontrol">Order Summary Output</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38317e179 ">
              <p>This value is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_output_order_summary_output.htm" target="_blank">OrderSummaryOutputRepresentation</a>.</p>
              <p style="margin-bottom:0;">The
                <strong class="uicontrol">orderSummaryId</strong> field contains the ID of the created order
                summary.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")
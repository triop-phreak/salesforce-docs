---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9db0096a90e5d0a7385ec9dfe5a14e553a340788654d7d69e02e586ca594c4f2
title: Invoke the Place Sales Transaction API in a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_invoke_place_sales_transaction_in_a_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_invoke_place_sales_transaction_in_a_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99aff582598d7211ab747d08a8190cdbe65a3bb146e7fe1a9fd3e66747f94ac1
description: Invoke the Place Sales Transaction (PST) API to create, update, and delete quotes and orders and price their related products and services. Before you can invoke the action, create and set the values of an Apex-defined variable to use as the graph input for the action. You can use the other inputs to configure how Salesforce prices and validates the quote or order. The action returns the ID of the sales transaction as well as status information.
products:
  - Revenue Cloud
release: "264"
---
# Invoke the Place Sales Transaction API in a Flow

Invoke the Place Sales Transaction (PST) API to create, update, and delete quotes and orders and price their related products and services. Before you can invoke the action, create and set the values of an Apex-defined variable to use as the graph input for the action. You can use the other inputs to configure how Salesforce prices and validates the quote or order. The action returns the ID of the sales transaction as well as status information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Use the Invoke Place Sales Transaction API action in Agentforce Quoting flows only. The action is designed for the Agentforce Quoting flow execution context and isn't compatible with other flow types. To call the Place Sales Transaction API from a flow other than an Agentforce Quoting flow, use a custom Apex action that calls the API directly. The Place Sales Transaction invocable action is designed for agentic invocation and doesn't support ramp deals or automated processes.

In Flow Builder, add an Action element to your flow. Select the **Revenue Cloud** category, and search for Invoke Place Sales Transaction API.

## Set Input Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186375e87">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186375e90">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d186375e87 "><strong class="uicontrol">Catalog Rates Preferences</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186375e90 ">
              <p>Specify how <span>Revenue Cloud</span> prices a quote or order during
                processing. For example, if you add a quote line item to a quote,
                it’s possible that you don’t want to price the quote yet. Possible
                values are:</p>
              <ul>
                <li><code>Force</code>—Always price the quote or order.</li>

                <li><code>Skip</code>—Never price the quote or order.</li>

                <li><code>System</code>—Follow the system preference, which
                  is used to determine whether a pricing calculation is
                  required.</li>

              </ul>
              <p style="margin-bottom:0;">The default value is <code>System</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d186375e87 ">
              <strong class="uicontrol">Configuration Method</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186375e90 ">
              <p>Specify when <span>Revenue Cloud</span> fetches rate card entries for quote
                line items with usage-based pricing during the quote creation
                process. Possible values are:</p>
              <ul>
                <li><code>Fetch</code>—Retrieve the rate card entries during
                  the quote creation process.</li>

                <li><code>Skip</code>—Skip retrieving rate card entries for
                  quote line items during the quote creation process.</li>

              </ul>
              <p style="margin-bottom:0;">The default value is <code>Skip</code>. This property is
                available only when usage-based selling is enabled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d186375e87 ">
              <strong class="uicontrol">Configuration Options</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186375e90 ">
              <p>Specify the rules that Salesforce follows to validate a quote or
                order. These options are expressed as booleans. To specify Revenue
                Cloud to perform an action, set the value for the option to true.
                You can specify true for multiple options. Options include:</p>
              <ul>
                <li><code>validateProductCatalog</code>—When
                  <code>true</code>, validates against the product
                  catalog.
                </li>

                <li><code>validateAmendRenewCancel</code>—When
                  <code>true</code>, runs validations for amend,
                  renew, or cancel processes.
                </li>

                <li><code>executeConfigurationRules</code>—When
                  <code>true</code>, the order must adhere to
                  configuration rules during processing. When false, the rules
                  are bypassed and a warning is issued.
                </li>

                <li><code>addDefaultConfiguration</code>—When
                  <code>true</code>, automatically add the default
                  configurations to the quote or order.
                </li>

              </ul>
              <p style="margin-bottom:0;">The default value for all options is
                <code>false</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d186375e87 ">
              <strong class="uicontrol">Context Detail</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186375e90 ">Specify a string that contains the context ID so you can reuse
              the session context in a subsequent Place Sales Transaction API
              operation.</td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d186375e87 "><strong class="uicontrol">Graph</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186375e90 ">
              <p>This input is an Apex-defined variable of class <a href="https://developer.salesforce.com/docs/atlas.en-us.254.0.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_namespace_RevSalesTrxn.htm" target="_blank">RevSalesTrxn_RecordReference</a>. It has two fields.</p>
              <ul>
                <li><code>graphId</code>—A string that identifies the
                  graph.</li>

                <li><code>records</code>—An Apex-defined variable of class
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_namespace_RevSalesTrxn.htm" target="_blank">RevSalesTrxn_RecordReference</a>.
                </li>

              </ul>
              <p>The value of the <code>records</code> field depends on
                the object that you’re acting on and the action that you’re
                taking on the object. For example, to add line items to a Quote,
                you can set the <code>records</code> field as follows.</p>
              <ul>
                <li><code>RecordReference.referenceId</code>—A string that
                  identifies the variable.</li>

                <li><code>RecordReference.record.method</code>—A string that
                  defines the API method to call, for example, POST.</li>

                <li><code>RecordReference.record.type</code>—A string that
                  defines the object to change, for example,
                  QuoteLineItem.</li>

                <li><code>RecordReference.record.fieldValues</code>—A
                  collection of Apex-defined variables of class
                  RevSalesTrxn_RecordMapWrapper. Add the value of these
                  Apex-defined variables to the <code>fieldValues</code> collection.<ul>
                    <li><code>TransactionNameRecordMapWrapper</code></li>

                    <li><code>OppNameRecordMapWrapper</code></li>

                    <li><code>PricebookNameRecordMapWrapper</code></li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Context Detail** | An alphanumeric string that identifies the context. |
| **Sales Transaction ID** | The ID of the quote or order in this transaction. |
| **Status URL** | A link to the AsyncOperationTracker table that shows the status of your request. To return the status of that action, append an action’s Tracker ID to the URL. |
| **Tracker ID** | An alphanumeric string that identifies the specific action. To return the action’s status, append this ID to the Status URL. |

## Usage

To set up the Place Sales Transaction API input:

- Use an Assignment element to set the field values of the `TransactionNameRecordMapWrapper`, `OppNameRecordMapWrapper`, and `PricebookNameRecordMapWrapper` of RevSalesTrxn\_RecordMapWrapper class variables.
- If you want to include configuration options, create the options as new Boolean variables.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Updates made through the Sales Transaction Line Editor don’t trigger record-triggered flows on Quote Line Group. The Sales Transaction Line Editor processes these updates through the Place Sales Transaction API in this order: Quote, Quote Line Group, and then Quote Line Item. When a Quote Line Group field changes in the Sales Transaction Line Editor and related Quote Line Items require updates, use custom Apex hooks instead of declarative record-triggered flows.
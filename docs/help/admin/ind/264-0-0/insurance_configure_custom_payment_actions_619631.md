---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ed6d17b9eced3ff67433f0ad8775abafc0789e02c0c9127018dacfa380e9a73
title: Configure Custom Payment Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_custom_payment_actions_619631.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_custom_payment_actions_619631.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcdf26a1daead029329926baba521a8bddc9ba47c6adb8bc451d4a4742f1321e
description: Configure custom actions that invoke your own front- and back-end processes when users click specific payment actions. For example, configure a custom Request Authority payment action to invoke an integration procedure that changes a payment detail status to Pending Authority, and that invokes an approval process.
products:
  - Insurance
release: "264"
---
# Configure Custom Payment Actions

Configure custom actions that invoke your own front- and back-end processes when users click specific payment actions. For example, configure a custom **Request Authority** payment action to invoke an integration procedure that changes a payment detail status to **Pending Authority**, and that invokes an approval process.

Before You Begin

Get a head start with the Vlocity Actions DataPack for Payment Actions. It includes a **PaymentDetailRequestAuthorityAction** Vlocity Action that you can customize or use as a template. See [Download and Import Vlocity Actions DataPack for Payment Actions](https://help.salesforce.com/s/articleView?id=ind.insurance_download_and_import_vlocity_actions_datapack_forpayment_actions_619933.htm&release=264.0.0&type=5 "Get a head-start configuring custom payment actions that invoke your own front- and back-end processes when users click specific payment actions. Download and import a DataPack with Vlocity Actions to customize or use as templates.").

You can also use a **Request Ex Gratia** Vlocity Action included with your org. See [Configure the Request Ex Gratia Payment Action](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_request_ex_gratia_payment_action_619782.htm&release=264.0.0&type=5 "Configure a Request Ex Gratia payment action to streamline requests for ex gratia payments. When users click Request Ex Gratia, the action invokes an integration procedure that changes a payment detail status to Ex Gratia Requested. The action also invokes an approval process. For approved requests, a custom setting lets the limit class allow payments to post if they're over the limit.").

1. Configure a business process, typically an approval process, for your custom payment action.
    
    For example, if you plan to use the **PaymentDetailRequestAuthorityAction** Vlocity Action, configure an approval process to run when users click **Request Authority**.
2. Create an integration procedure associated with this payment action.
    
    For example, if you're configuring the **PaymentDetailRequestAuthorityAction** Vlocity Action, create an integration procedure that:
    
    - Accept as input either `PaymentId` from the Claim Payment Summary object or `ItemId`  from the Claim Coverage Payment Detail object.
        
        Format the JSON structure like this:
        
        ```json
        {
          "itemIds": [
            {
              "Id": "0l25c000000CalvAAC"
            },
            {
              "Id": "0l25c000000CalvAAC"
            }
          ]
        }
        ```
    - Updates the status of a payment detail record to a value such as **Authority Requested**.
    - Launches your approval process.
3. From the App Launcher, find and select **Vlocity Actions**.
4. Click **New** to add a custom payment action, or click an action in the list to edit it.
5. Enter details about the payment action.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d281282e177">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Vlocity Actions Name</strong>
                  </p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d281282e186">
                  <p style="margin-bottom:0;">A description of the payment action.</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Vlocity Actions Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d281282e177 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Applicable Type</strong>
                  </p>
                </td>

                <td data-label="A description of the payment action." class="slds-cell-wrap" style="vertical-align:top;" headers="d281282e186 ">
                  <p>Remove <strong class="uicontrol">All</strong> from the Chosen list, and add
                    <strong class="uicontrol">ClaimCoveragePaymentDetail</strong>.
                  </p>
                  <p style="margin-bottom:0;" id="insurance_configure_custom_payment_actions_619631__uuid-42f3e451-091c-6189-6ad9-5c935bb7315d_para-idm3303287160473750"><a name="insurance_configure_custom_payment_actions_619631__uuid-42f3e451-091c-6189-6ad9-5c935bb7315d_para-idm3303287160473750"><!-- --></a>If <strong class="uicontrol">ClaimCoveragePaymentDetail</strong> is missing from the
                    list, go to Object Manager and open <strong class="uicontrol">Vlocity Action</strong>.
                    Then add <strong class="uicontrol">ClaimCoveragePaymentDetail</strong> as a picklist
                    value to the <strong class="uicontrol">Applicable Type</strong> field.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Vlocity Actions Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d281282e177 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Display Label</strong>
                  </p>
                </td>

                <td data-label="A description of the payment action." class="slds-cell-wrap" style="vertical-align:top;" headers="d281282e186 ">
                  <p style="margin-bottom:0;">The label to show users for this action.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Vlocity Actions Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d281282e177 ">
                  <p style="margin-bottom:0;" id="insurance_configure_custom_payment_actions_619631__uuid-42f3e451-091c-6189-6ad9-5c935bb7315d_para-idm3303290135292130"><a name="insurance_configure_custom_payment_actions_619631__uuid-42f3e451-091c-6189-6ad9-5c935bb7315d_para-idm3303290135292130"><!-- --></a>
                    <strong class="uicontrol">Filter</strong>
                  </p>
                </td>

                <td data-label="A description of the payment action." class="slds-cell-wrap" style="vertical-align:top;" headers="d281282e186 ">
                  <p id="insurance_configure_custom_payment_actions_619631__uuid-42f3e451-091c-6189-6ad9-5c935bb7315d_para-idm3303290135325806"><a name="insurance_configure_custom_payment_actions_619631__uuid-42f3e451-091c-6189-6ad9-5c935bb7315d_para-idm3303290135325806"><!-- --></a>The payment status values that go along with this payment action. Users
                    can click the payment action only if the payment detail status meets the
                    filter criteria.</p>
                  <p>If you're configuring the <strong class="uicontrol">PaymentDetailRequestAuthorityAction</strong>
                    Vlocity Action, specify which
                    unpaid payment detail statuses show the <strong class="uicontrol">Request
                      Authority</strong> payment action. </p>
                  <p id="insurance_configure_custom_payment_actions_619631__uuid-42f3e451-091c-6189-6ad9-5c935bb7315d_para-idm3303290135383384"><a name="insurance_configure_custom_payment_actions_619631__uuid-42f3e451-091c-6189-6ad9-5c935bb7315d_para-idm3303290135383384"><!-- --></a>Format: <kbd>Status IN ('&lt;value&gt;',
                      '&lt;value&gt;', ...,
                      '&lt;value&gt;')</kbd>
                  </p>
                  <p style="margin-bottom:0;" id="insurance_configure_custom_payment_actions_619631__uuid-42f3e451-091c-6189-6ad9-5c935bb7315d_para-idm3303290135399280"><a name="insurance_configure_custom_payment_actions_619631__uuid-42f3e451-091c-6189-6ad9-5c935bb7315d_para-idm3303290135399280"><!-- --></a>Example: <kbd>Status IN ('New', 'Open', 'Authority
                      Denied')</kbd>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Vlocity Actions Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d281282e177 ">
                  <p>
                    <strong class="uicontrol">Target URL</strong>
                  </p>
                  <p>or</p>
                  <p style="margin-bottom:0;" id="insurance_configure_custom_payment_actions_619631__uuid-42f3e451-091c-6189-6ad9-5c935bb7315d_para-idm3303290135570858"><a name="insurance_configure_custom_payment_actions_619631__uuid-42f3e451-091c-6189-6ad9-5c935bb7315d_para-idm3303290135570858"><!-- --></a><strong class="uicontrol">Invocation Class Name</strong>, <strong class="uicontrol">Invocation
                      Method Name</strong></p>
                </td>

                <td data-label="A description of the payment action." class="slds-cell-wrap" style="vertical-align:top;" headers="d281282e186 ">
                  <p>Use these fields to configure either a front-end or back-end
                    process.</p>
                  <ul>
                    <li>
                      <p>For a front-end process, for <strong class="uicontrol">Target URL</strong>,
                        enter the URL of an OmniScript to launch when the user clicks the
                        payment action.</p>
                    </li>

                    <li>
                      <p>For a back-end process, for <strong class="uicontrol">Invocation Class
                          Name</strong> and <strong class="uicontrol">Invocation Method Name</strong>,
                        enter the class and method names for the remote action to launch
                        when the user clicks the payment action.</p>
                    </li>

                  </ul>
                  <p style="margin-bottom:0;">If you're configuring the
                    <strong class="uicontrol">PaymentDetailRequestAuthorityAction</strong>
                    Vlocity Action, have it call the integration
                    procedure you configured for the <strong class="uicontrol">Request Authority</strong>
                    payment action.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![Example of a configured PaymentDetailRequestAuthorityAction​ payment action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_vaction_reqauth_ip.png)
6. Confirm that the user interface lets users click the payment action for the correct claim payment statuses.
    
    If a claim's **Financials** tab doesn't show the action, clear the session cache and reload the page.
    
    Make sure that individual payment details show the action, and that the action dropdown at the top of the page shows the action only if it applies to all the selected payment details. Also confirm that front- and back-end processes launch as expected for the new action.
    
    ![Multiple payment details selected with an option to pay them all](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_financials_multiselect_800.png)

Users who process claims can select the payment action if selected claim payment detail statuses meet the filter criteria for that action.

![An open payment detail with options to edit, delete, or request approval](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_financials_800.png)
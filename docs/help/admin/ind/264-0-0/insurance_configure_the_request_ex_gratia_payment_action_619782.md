---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b228414a52b83221f24080d88d731fee9e9d3a415f4014364d20e2841dda62e3
title: Configure the Request Ex Gratia Payment Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_the_request_ex_gratia_payment_action_619782.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_request_ex_gratia_payment_action_619782.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2176be55416515ddb845e803f2b67885e38aaa4402ec1481fa01ab7b02f63c3
description: Configure a Request Ex Gratia payment action to streamline requests for ex gratia payments. When users click Request Ex Gratia, the action invokes an integration procedure that changes a payment detail status to Ex Gratia Requested. The action also invokes an approval process. For approved requests, a custom setting lets the limit class allow payments to post if they're over the limit.
products:
  - Insurance
release: "264"
---
# Configure the Request Ex Gratia Payment Action

Configure a **Request Ex Gratia** payment action to streamline requests for ex gratia payments. When users click **Request Ex Gratia**, the action invokes an integration procedure that changes a payment detail status to **Ex Gratia Requested**. The action also invokes an approval process. For approved requests, a custom setting lets the limit class allow payments to post if they're over the limit.

Before You Begin

Get a head start with the Vlocity Actions DataPack for Payment Actions. It includes a **PaymentDetailRequestExGratiaAction** Vlocity Action that you can customize or use as a template. See [Download and Import Vlocity Actions DataPack for Payment Actions](https://help.salesforce.com/s/articleView?id=ind.insurance_download_and_import_vlocity_actions_datapack_forpayment_actions_619933.htm&release=264.0.0&type=5 "Get a head-start configuring custom payment actions that invoke your own front- and back-end processes when users click specific payment actions. Download and import a DataPack with Vlocity Actions to customize or use as templates.").

Your configuration includes:

- A business process, typically an approval process, to run when users click **Request Ex Gratia**.
- An integration procedure that updates the status of a payment detail record, and that launches your approval process.
- A custom setting called **PayOverLimitStatuses** that specifies which payment detail statuses let the limit class allow payments to post if they're over the limit.
- The **PaymentDetailRequestExGratiaAction** Vlocity Action, which calls your integration procedure. This action also specifies which payment detail statuses show the **Request Ex Gratia** payment action.

1. Configure a business process, typically an approval process, to run when users click **Request Ex Gratia**.
2. Create an integration procedure that:
    
    - Accept as inputs either `PaymentId` from the Claim Payment Summary object or  `ItemId`  from the Claim Coverage Payment Detail object.
        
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
    - Updates the status of a payment detail record to a value such as **Ex Gratia Requested**.
    - Launches your approval process.
3. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
4. Next to **Insurance Configuration Setup**, click **Manage**.
5. Click **New**.
6. Configure a custom setting called PayOverLimitStatuses.
    
    For **Setup Value**, enter Ex Gratia Approved.
    
    ![The Insurance Configuration Setup Edit UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_insconfigsetup_payoverlimitstatuses.png)
7. From the App Launcher, find and select **Vlocity Actions**.
8. Click **PaymentDetailRequestExGratiaAction**.
9. Enter details about the payment action.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50112e252">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Vlocity Actions Name</strong>
                  </p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50112e261">
                  <p style="margin-bottom:0;"><strong class="uicontrol">PaymentDetailRequestExGratiaAction</strong>. </p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Vlocity Actions Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50112e252 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Applicable Type</strong>
                  </p>
                </td>

                <td data-label="PaymentDetailRequestExGratiaAction." class="slds-cell-wrap" style="vertical-align:top;" headers="d50112e261 ">
                  <p><strong class="uicontrol">ClaimCoveragePaymentDetail</strong>.</p>
                  <p style="margin-bottom:0;" id="insurance_configure_the_request_ex_gratia_payment_action_619782__uuid-8a39f633-68f8-da59-ec6a-1514bda92857_para-idm3301645071647573"><a name="insurance_configure_the_request_ex_gratia_payment_action_619782__uuid-8a39f633-68f8-da59-ec6a-1514bda92857_para-idm3301645071647573"><!-- --></a>If <strong class="uicontrol">ClaimCoveragePaymentDetail</strong> is missing from the
                    list, go to Object Manager and open <strong class="uicontrol">Vlocity Action</strong>.
                    Then add <strong class="uicontrol">ClaimCoveragePaymentDetail</strong> as a picklist
                    value to the <strong class="uicontrol">Applicable Type</strong> field.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Vlocity Actions Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50112e252 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Display Label</strong>
                  </p>
                </td>

                <td data-label="PaymentDetailRequestExGratiaAction." class="slds-cell-wrap" style="vertical-align:top;" headers="d50112e261 ">
                  <p style="margin-bottom:0;">The label to show users for this action.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Vlocity Actions Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50112e252 ">
                  <p style="margin-bottom:0;" id="insurance_configure_the_request_ex_gratia_payment_action_619782__uuid-8a39f633-68f8-da59-ec6a-1514bda92857_para-idm3303290143295144"><a name="insurance_configure_the_request_ex_gratia_payment_action_619782__uuid-8a39f633-68f8-da59-ec6a-1514bda92857_para-idm3303290143295144"><!-- --></a>
                    <strong class="uicontrol">Filter</strong>
                  </p>
                </td>

                <td data-label="PaymentDetailRequestExGratiaAction." class="slds-cell-wrap" style="vertical-align:top;" headers="d50112e261 ">
                  <p id="insurance_configure_the_request_ex_gratia_payment_action_619782__uuid-8a39f633-68f8-da59-ec6a-1514bda92857_para-idm3304935214942715"><a name="insurance_configure_the_request_ex_gratia_payment_action_619782__uuid-8a39f633-68f8-da59-ec6a-1514bda92857_para-idm3304935214942715"><!-- --></a>The payment status values that go along with this payment action. Users
                    can click the payment action only if the claim payment status meets the
                    filter criteria.</p>
                  <p id="insurance_configure_the_request_ex_gratia_payment_action_619782__uuid-8a39f633-68f8-da59-ec6a-1514bda92857_para-idm3306580286590286"><a name="insurance_configure_the_request_ex_gratia_payment_action_619782__uuid-8a39f633-68f8-da59-ec6a-1514bda92857_para-idm3306580286590286"><!-- --></a>Let users click <strong class="uicontrol">Request Ex Gratia</strong> only for
                    unpaid payment detail records, not paid ones.</p>
                  <p id="insurance_configure_the_request_ex_gratia_payment_action_619782__uuid-8a39f633-68f8-da59-ec6a-1514bda92857_para-idm3308225358237857"><a name="insurance_configure_the_request_ex_gratia_payment_action_619782__uuid-8a39f633-68f8-da59-ec6a-1514bda92857_para-idm3308225358237857"><!-- --></a>Format: <kbd>Status IN (&lt;value&gt;,
                      &lt;value&gt;, ...,
                      &lt;value&gt;)</kbd>
                  </p>
                  <p style="margin-bottom:0;" id="insurance_configure_the_request_ex_gratia_payment_action_619782__uuid-8a39f633-68f8-da59-ec6a-1514bda92857_para-idm3309870429885428"><a name="insurance_configure_the_request_ex_gratia_payment_action_619782__uuid-8a39f633-68f8-da59-ec6a-1514bda92857_para-idm3309870429885428"><!-- --></a>Example: <kbd>Status IN (New, Open, Authority
                      Denied)</kbd>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Vlocity Actions Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50112e252 ">
                  <p style="margin-bottom:0;" id="insurance_configure_the_request_ex_gratia_payment_action_619782__uuid-8a39f633-68f8-da59-ec6a-1514bda92857_para-idm33011515501532999"><a name="insurance_configure_the_request_ex_gratia_payment_action_619782__uuid-8a39f633-68f8-da59-ec6a-1514bda92857_para-idm33011515501532999"><!-- --></a><strong class="uicontrol">Invocation Class Name</strong>, <strong class="uicontrol">Invocation
                      Method Name</strong></p>
                </td>

                <td data-label="PaymentDetailRequestExGratiaAction." class="slds-cell-wrap" style="vertical-align:top;" headers="d50112e261 ">
                  <p style="margin-bottom:0;">Enter values that call the integration procedure you configured
                    for the <strong class="uicontrol">Request Ex
                      Gratia</strong> payment action. </p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![Example of a configured PaymentDetailRequestExGratiaAction​ payment action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_vaction_reqexgratia_ip.png)
10. Confirm that the user interface lets users click the **Request Ex Gratia** payment action for the correct payment detail statuses.
    
    If a claim's **Financials** tab doesn't show the action as expected, clear the session cache and reload the page.
    
    Make sure that individual payment details show the action, and that the action dropdown at the top of the page shows the action only if it applies to all the selected payment details. Also confirm that the approval process launches as expected for the new action.
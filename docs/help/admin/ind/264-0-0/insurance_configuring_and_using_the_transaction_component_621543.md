---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c30af34b5e2204e24ca0dc943fd90d3315621fbfbab39569abd8d4494bee8755
title: Configuring and Using the Transaction Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configuring_and_using_the_transaction_component_621543.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configuring_and_using_the_transaction_component_621543.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed79d8cb8414cec037737a143a8725477819451ed7361af73f19521af5f455e8
description: The Transaction component list is supported for claims and assets (insurance policies). To use it, add the transaction component to the claims and asset detail pages, then associate it with an Integration Procedure.
products:
  - Insurance
release: "264"
---
# Configuring and Using the Transaction Component

The Transaction component list is supported for claims and assets (insurance policies). To use it, add the transaction component to the claims and asset detail pages, then associate it with an Integration Procedure.

Here's the workflow:

1. [Customize Transaction Objects](https://help.salesforce.com/s/articleView?id=ind.insurance_customize_transaction_objects_621560.htm&release=264.0.0&type=5 "Vlocity provides a Transactions object to support transaction component functionality.")
2. Set Up a Transaction Component OmniForm
3. Set Up Transaction Component Post IPs and Integration Procedures
4. Add the Transaction Component to Pages

## Set Up a Transaction Component OmniForm

This OmniForm appears when you create a transaction in an asset or a claim.

1. Go to OmniScript Designer and create a new OmniScript that you can use as an OmniForm. Enter: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d289579e70">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d289579e73">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e70 ">
                  <p style="margin-bottom:0;"><strong class="uicontrol">Name</strong></p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e73 ">
                  <p style="margin-bottom:0;"><kbd>Transaction OmniForm</kbd> or something similar</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e70 ">
                  <p style="margin-bottom:0;"><strong class="uicontrol">Type</strong></p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e73 ">
                  <p style="margin-bottom:0;"><kbd>Claim</kbd> or <kbd>Asset</kbd>
                  </p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e70 ">
                  <p style="margin-bottom:0;"><strong class="uicontrol">SubType</strong></p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e73 ">
                  <p style="margin-bottom:0;"><kbd>Transaction</kbd></p>
                </td>
              </tr>
            </tbody>
          </table>
2. From Groups, drag a Step onto the OmniScript structure and name it Transaction.
3. Add Inputs to the Step to create the transaction.
4. From Actions, drag a Submit remote action under the step.

## Set Up Transaction Component Post IPs and Integration Procedures

Create two Integration Procedures for each object you want to add the transaction component to: a Post-Integration Procedure ("Post IP"), and an Integration Procedure that calls the Post IP.

1. Go to OmniStudio Integration Procedures and click New to create a new PostIP integration procedure. Enter:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d289579e147">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d289579e153">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e147 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Name</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e153 ">
                  <p style="margin-bottom:0;"><kbd>ClaimPostIP</kbd>, <kbd>AssetPostIP</kbd>, or something similar</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e147 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Type</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e153 ">
                  <p style="margin-bottom:0;"><kbd>Claim</kbd> or <kbd>Asset</kbd>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e147 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">SubType</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e153 ">
                  <p style="margin-bottom:0;">
                    <kbd>PostTransaction</kbd>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
2. Drag a Remote Action onto the Structure. Enter:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d289579e249">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d289579e255">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e249 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Element Name</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e255 ">
                  <p style="margin-bottom:0;">Descriptive name</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e249 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Remote Class</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e255 ">
                  <p style="margin-bottom:0;"><kbd>InsuranceClaimHandler</kbd> or <kbd>InsuranceAssetHandler</kbd>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e249 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Remote Method</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e255 ">
                  <p style="margin-bottom:0;"><kbd>upsertClaimTransaction</kbd> or <kbd>upsertAssetTransaction</kbd>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
3. Drag an Omnistudio Data Mapper Post Action onto the Structure under the Remote Action.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    In this procedure, the Post IP calls a Data Mapper. Your Post IP can call a Data Mapper, an Apex class, or another action of your choice.
    
    1. Give the action an Element Name.
    2. Click the link beside the Data Mapper Interface field to create a new Data Mapper.
    3. On the Vlocity Data Mapper Interface page, on the Object tab, enter either InsClaimReserveTransaction\_\_c or InsAssetReserveTransaction\_\_c.
    4. In the Fields tab, enter information for the fields you will use on the transaction component.
    
    This is your Post IP. Now you can create an Integration Procedure that calls this Post IP.
4. Go to Vlocity Integration Procedures and click New. Enter:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d289579e396">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d289579e402">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e396 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Name</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e402 ">
                  <p style="margin-bottom:0;"><kbd>TransactionForm</kbd> or something similar</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e396 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Type</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e402 ">
                  <p style="margin-bottom:0;"><kbd>Claim</kbd> or <kbd>Asset</kbd>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e396 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">SubType</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e402 ">
                  <p style="margin-bottom:0;">
                    <kbd>Transaction</kbd>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
5. Drag an OmniForm action onto the Structure. Enter:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d289579e495">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d289579e501">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e495 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Element Name</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e501 ">
                  <p style="margin-bottom:0;"><kbd>Transaction</kbd> or something similar</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e495 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Type</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e501 ">
                  <p style="margin-bottom:0;"><kbd>Claim</kbd> or <kbd>Asset</kbd>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e495 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">SubType</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e501 ">
                  <p style="margin-bottom:0;">
                    <kbd>Transaction</kbd>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e495 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Post IP</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d289579e501 ">
                  <p style="margin-bottom:0;">The name of the Post IP you just created</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    You reference this Integration Procedure (not the Post IP) when you add a transaction component to a page.

## Add the Transaction Component to Pages

When you add the transaction component to a page, you also specify the Integration Procedure for the object.

1. Go to the asset or claim detail view, go to the gear menu, and select **Edit Page**.
2. Drag and drop the **Vlocity Transactions List Component** onto the detail page.
3. On the right pane, enter the name of the Integration Procedure for this type of object.

- **[Customize Transaction Objects](https://help.salesforce.com/s/articleView?id=ind.insurance_customize_transaction_objects_621560.htm&release=264.0.0&type=5)**  
    Vlocity provides a Transactions object to support transaction component functionality.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5455ca8d30cb3786ad67afa820479e4d1c5cbd4beda8ced477f440576ff41803
title: Configure Keyword Suggestions in Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_model_app_contract_keyword_auto_completion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_model_app_contract_keyword_auto_completion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c91f58a44fa408b8dfcda4d03d36e3ffa5ecef28071c5f945b3f5f629a19a05c
description: Create or customize well-formed and accurate keywords in contracts by setting up the auto-completion feature in your VS Code based Modeler.
products:
  - Consumer Goods
release: "264"
---
# Configure Keyword Suggestions in Contracts

Create or customize well-formed and accurate keywords in contracts by setting up the auto-completion feature in your VS Code based Modeler.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28190e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28190e63 ">To configure keyword auto-completion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28190e63 ">Customizer, admin</td>

          </tr>
        </tbody>
      </table>

Starting Summer’24, VS Code Modeler supports automatic completion of the `actionType` keyword in the process contract and the `pagePattern` and `bindingMode` keywords in the UI contract. The auto-completion of keyword values works with the support of the VS Code extension XML Language Support by Red Hat.

Prerequisites:

- VS Code extension XML Language Support by Red Hat is installed in your VS Code Modeler.
- You’ve generated a successful build of the Modeler design contracts in your workspace.

1. To activate the `USE_LATEST_XSD_VALIDATIONS` configuration in your workspace, upgrade your workspace by running this command: `sf modeler workspace upgrade`
2. In $workspace/branch.config.json, set the `USE_LATEST_XSD_VALIDATIONS` configuration to `true`.
3. For the XSD validations to take effect, upgrade your workspace again by running this command: `sf modeler workspace upgrade`
4. To build the contracts in your workspace, run this command: `sf modeler workspace build`
    
    The build action fails if the workspace includes contracts that don’t satisfy the validation rules. In the CLI console, the generator returns a log of the ill-formed contracts with validation error details.![Build error details in the CLI console.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_auto_completion_build_failure.png)
5. To open a contract, command+click the file link in the error log.
6. To invoke the prompt, hover over the erroneous keyword value and view the possible valid values for the keyword.
    
    ![Shows the valid values applicable for the keyword The Quick Fix suggestions corective actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_auto_completion_keyword_proposal.png)
7. Click **Quick Fix** and select the correct value that you want to replace in the keyword.
8. To add a value to a blank keyword, press control+Space in Mac or CTRL+Space in Windows to launch a list of values allowed for the keyword.
9. Select the appropriate value and save the contract.
10. To verify that the modified keyword values satisfy the XSD validations, build the contracts in your workspace by running this command: `sf modeler workspace build`
11. To test the changes, start the simulator app by running this command: `sf modeler workspace server start`
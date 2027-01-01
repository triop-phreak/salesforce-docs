---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bed4b9ea4920b992a67f54f58cbdd78be97ea3b1c00de46407851858f21b652
title: Consumer Goods Cloud Offline Mobile App Customization Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_customization_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_customization_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 685cfd84c7923bba6d168c6aab07052176ab1eb0320657b1c5bf27c8b83e2380
description: You can customize the core design contracts or add custom contracts and define the desired customization. Test the customization in the simulator app and deploy the customizations to Consumer Goods Cloud offline mobile app users.
products:
  - Consumer Goods
release: "264"
---
# Consumer Goods Cloud Offline Mobile App Customization Workflow

You can customize the core design contracts or add custom contracts and define the desired customization. Test the customization in the simulator app and deploy the customizations to Consumer Goods Cloud offline mobile app users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68027e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68027e58 ">To customize the CG Cloud offline mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68027e58 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

The workflow explains how you can plan, develop, test, and deploy your Consumer Goods Cloud offline mobile app customizations.

![Illustrates the highlevel sequence of steps to customize the mobile app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_customization_workflow.png)

1. In the Salesforce Lightning App Builder, download the Modeler Design Contracts package from the Custom - Managed section.
2. Set up a source control management system (Git recommended) to host the design contracts.
    
    See [Set Up Git for Easy Integration of Releases](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_setup_git_parent.htm&release=264.0.0&type=5 "To update customized contracts from a newly-released version and to create a customized contract based on a specific version, we recommend that you set up your Git repository and branches as shown in this workflow.").
3. In Git, check out the feature branch where you want to implement and test your customization project.
4. Create a workspace by running `sf modeler workspace create`.
5. Extract the Modeler Design Contracts ZIP file and copy the contents of the contracts folder to the src folder in your workspace.
6. Customize the core contracts for your project. You can also create a custom module and add the required contracts and logic files. To add a custom module and its contracts by running `sf modeler workspace add`.
    
    See [Add Module and Contracts](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_model_app_contract_add_wizard_module_contracts.htm&release=264.0.0&type=5 "Create a custom module, or add an object, method, or user interface to an existing module for your project.").
7. Build the runtime artifacts by running `sf modeler workspace build`.
8. Start the Modeler server by running `sf modeler workspace server start`.
    
    See [Start the Simulator App for the First Time](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_start_the_simulator_app_for_the_first_time.htm&release=264.0.0&type=5 "After you create the Modeler workspace and generate a successful build in VS Code based Modeler, launch the simulator UI of the mobile app. Test the Consumer Goods Cloud offline mobile app as it appears on one of the available target platforms on a tablet or mobile phone.").
9. Test and verify the customization in the simulator app UI.
    
    If the customization fails, fix the issues and repeat the steps starting with extracting the Modeler Design Contracts ZIP file until the customization is successfully implemented.
10. Check in the customized design contracts to the feature branch.
11. Generate the deployment ZIP file by running `sf modeler workspace package`.
12. Register the deployment file in the Sync Management app and publish the customization changes to the Consumer Goods Cloud offline mobile app users.
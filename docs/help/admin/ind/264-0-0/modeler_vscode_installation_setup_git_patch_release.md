---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 139181c95545aec8f0cb9cec5b6ffbb239c9cd9074045ccd605d6553a8e8e2b8
title: Set Up and Deploy Patch Release Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_installation_setup_git_patch_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_setup_git_patch_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bee89ea8308d3a40990bb727d92c5c86bec6203fe405655d17ca5bc30cb832bf
description: When we release a patch version of the contracts, download and extract the patch contents into a branch off the appropriate release core branch. You can test the patch version from that branch, and then merge into the core branch. You can then pull the changes from the core branch into your working branches as needed. Example of patch release - update from 246.0 to 246.1, or from 246.1 to 246.2.
products:
  - Consumer Goods
release: "264"
---
# Set Up and Deploy Patch Release Version

When we release a patch version of the contracts, download and extract the patch contents into a branch off the appropriate release core branch. You can test the patch version from that branch, and then merge into the core branch. You can then pull the changes from the core branch into your working branches as needed. Example of patch release - update from 246.0 to 246.1, or from 246.1 to 246.2.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71915e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71915e62 ">To set up Git repo:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71915e62 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

Follow this workflow to set up, deploy, and use the updated contracts in your Git repository.

![Git setup for patch release.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_git_setup_patch_release.png)

1. Create a feature branch off the core branch to update the core contracts.
2. Delete the src folder in the workspace. Then, [import](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_import_contracts.htm&language=en_US) the core design contracts of the target patch release to the feature branch, by running this command from the src folder of your workspace: `sf modeler workspace utils importContracts -i DesignContracts.zip`
3. Run a pull request against the 246-core branch.
4. Create a feature branch from the customizer branch to update the contracts on your customization branch.
5. Merge the 246-core branch into the 246-cust hotfix branch.
6. Resolve merge conflicts locally, if any. You can test the changes made as part of merge resolution in the feature branch.
7. When the merge is successful, run the necessary tests and pull the changes against the 246-cust branch.
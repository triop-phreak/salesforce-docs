---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9dfa3486ca1d4223e1deba46904a04f87c0d677c8506cefe53c818257ec9528e
title: Set Up and Deploy a Major Release Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_installation_setup_git_upgrade_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_setup_git_upgrade_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56acc3505ef5b0fc219c1b82d8de07273c1f42fba274ee4eeb3b128696cb4b48
description: Create branches for the target upgrade release, for example, 248-core and 248-cust. Retain the source release branches (246-core and 246-cust) for existing users running the application on version 246.
products:
  - Consumer Goods
release: "264"
---
# Set Up and Deploy a Major Release Version

Create branches for the target upgrade release, for example, 248-core and 248-cust. Retain the source release branches (246-core and 246-cust) for existing users running the application on version 246.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13516e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13516e60 ">To set up Git repo:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13516e60 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

When an upgraded version of design contracts is available from a subsequent major release, set up your Git repository and branches as shown in this workflow. For example, upgrade from Winter’24 to Spring’24 (246.4 → 248.0)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_important.png)

Important Follow the guideline for your git branches and have dedicated branches for Salesforce core contracts and you customizing contracts. In case you have not segregated core and cust branches there are risks to override your customization parts.

![Git setup workflow for upgrade release.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_git_setup_major_release.png)

On the new branches, you can integrate the new features, and implement and test the new custom features without affecting the support lines. After all work on the 248-cust branch is complete, create a Deployment.zip of that branch and upload to the production Salesforce org to distribute the changes to all users.

1. Create a branch for the target version (248-core) based on the existing source version branch (246-core).
2. Create a feature branch based on the target version branch (248-core) to update the core contracts.
3. Delete the src folder of the workspace. Then, [import](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_import_contracts.htm&language=en_US) the core design contracts into the feature branch by running this command: `sf modeler workspace utils importContracts -i DesignContracts.zip`
4. Create a pull request against the 248-core branch.
5. Create a branch for 248-cust based on the existing 246-cust branch.
6. Create a feature branch to update the contracts in your customizing branch.
7. Merge the 248-core branch into 248-cust-update-248-0.
8. Resolve merge conflicts locally, if any. You can test the changes made as part of the merge resolution in the feature branch.
9. When the merge is successful, run the necessary tests and pull the changes from the 248-cust branch.
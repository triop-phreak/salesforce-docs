---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eeae932228f48475a00d3242d1de431ef8b8e83789388e9d7cd4334dedc451d9
title: Migrate Windows Server Based Modeler Contracts to Visual Studio Code Based Modeler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_migration_windows_modeler_vscode_modeler.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_migration_windows_modeler_vscode_modeler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5902f1854f79614b9db6c68656dae0bc9218d0c309b722510ed2d2e912d657b
description: Migrate contracts from an existing project in Windows Server based Modeler to the latest version of VS Code based Modeler.
products:
  - Consumer Goods
release: "264"
---
# Migrate Windows Server Based Modeler Contracts to Visual Studio Code Based Modeler

Migrate contracts from an existing project in Windows Server based Modeler to the latest version of VS Code based Modeler.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59403e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59403e60 ">To migrate to VS Code Modeler</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59403e60 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

Use this workflow to set up your Git repo and migrate the contracts of your project from Windows Server based Modeler to a latest version of VS Code based Modeler. For example, migrate from Spring’XX version of Windows Server based Modeler to Summer’XX version of VS Code based Modeler.

![Git setup for users of Windows-based Modeler migrating to VSCode based Modeler..](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_git_setup_migration.png)

1. Update your customizer branch in Windows Server based Modeler with the latest core Modeler Content Package (MCP.zip) of SpringXX.
    1. Download the SpringXX core MCP zip from the Custom - Managed section of the Lightning App Builder and import it to the customizer branch in the Windows Server based Modeler.
    2. Resolve merge conflicts, if any.
    3. Export all the contracts of the project from the SpringXX customizer branch. From the Repository menu, select **Export Contracts** | **Snapshot Version (Complete)** and save the custom MCP locally.
2. Create a Spring’XX-core branch in your Git repo, and then perform these steps in this branch:
    1. Create a workspace in this branch. Run `sf modeler workspace create`.
    2. Import the core contracts from the ‘contracts’ folder of the SpringXX Cust\_MCP.zip to $workspace/src in the SpringXX-core branch. The custom contracts zip package includes the core contracts. Run `sf modeler workspace utils importContracts -i <SpringXX-Cust_MCP.zip_filepath> -c`
        
        This action transforms .core.xml files to .xml files. This action also transforms the XML business logic files to JavaScript (bl.js) files.
3. Create a SpringXX-cust branch based on the SpringXX-core branch.
4. In the SpringXX-cust branch, import the custom contracts to VS Code based Modeler syntax. Run `sf modeler workspace utils importContracts -i <SpringXX-Cust_MCP.zip_filepath>`
    
    This action transforms the XML business logic files to JavaScript (bl.js) files.
5. Create a branch for the SummerXX-core based on the existing SpringXX-core branch.
6. Create a feature branch based on the SummerXX-core to update the core contracts.
7. Import the core design contract into the feature branch. Run `sf modeler workspace utils importContracts -i <DesignContracts.zip_filepath>`
8. Create a pull request against SummerXX-core branch
9. Create a branch for SummerXX-cust based on the existing SpringXX-cust branch.
10. Create a feature branch to update the contracts in your customizing branch.
11. Merge the SummerXX-core branch to SummerXX-cust upgrade branch.
12. Resolve merge conflicts locally, if any. You can test the changes made as part of merge resolution in the feature branch.
13. After the merge is successful, run the necessary tests and pull changes to the SummerXX-cust branch.
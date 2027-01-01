---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d14c54d556990077754d99a171db34f68e5966bc26dadf74ccb7432d2842b298
title: Set Up Git for Easy Integration of Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_installation_setup_git_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_setup_git_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a333571d12fbf9eecd5ccf33eba8d30d9608ff88091b8bdcfc0dbd51e7940215
description: To update customized contracts from a newly-released version and to create a customized contract based on a specific version, we recommend that you set up your Git repository and branches as shown in this workflow.
products:
  - Consumer Goods
release: "264"
---
# Set Up Git for Easy Integration of Releases

To update customized contracts from a newly-released version and to create a customized contract based on a specific version, we recommend that you set up your Git repository and branches as shown in this workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73316e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73316e63 ">To set up Git repo:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73316e63 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

![Git setup for new release](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_git_setup_new_release.png)

1. Create a core branch specific to a release to host the core contracts extracted from the Design Contract zip. For example, a 246-core branch. For every major release, download the ModelerDesignContract zip from the Custom - Managed section of the Lightning App Builder in your Salesforce org into its own branch. You can integrate patch releases into the major release branch. We strongly advise that you use this branch to import only the core fixes and avoid modifying the design contracts in this branch.
2. Create a customizer branch and use it to develop custom features for your project, for example 246-cust.
3. Create feature-specific branches and use them for development work and pull the changes into the customizer branch.
4. You can operate the CLI on the customizer and feature branches to build the contracts and test the new development locally or to build a deployment.zip.
5. You can then deploy the deployment.zip to a Salesforce org and test the changes.
    
    You can also integrate the CLI on a build environment. First, install Salesforce CLI and the Modeler CLI plugin on the build environment. Then, after running a git clone, use the CLI to validate the model, build the model, and create the deployment.zip in an automated way.

- **[Set Up and Deploy Patch Release Version](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_setup_git_patch_release.htm&release=264.0.0&type=5)**  
    When we release a patch version of the contracts, download and extract the patch contents into a branch off the appropriate release core branch. You can test the patch version from that branch, and then merge into the core branch. You can then pull the changes from the core branch into your working branches as needed. Example of patch release - update from 246.0 to 246.1, or from 246.1 to 246.2.
- **[Set Up and Deploy a Major Release Version](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_setup_git_upgrade_release.htm&release=264.0.0&type=5)**  
    Create branches for the target upgrade release, for example, 248-core and 248-cust. Retain the source release branches (246-core and 246-cust) for existing users running the application on version 246.
- **[Create a Modeler Workspace](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_setup_create_workspace.htm&release=264.0.0&type=5)**  
    After you set up the repository and branches in Git, create a Modeler workspace on the feature branch that you intend to work on.
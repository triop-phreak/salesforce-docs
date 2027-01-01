---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f9473bdfde44e926eb6d5a5dc61d2321f78cc24c9b76d879721293daf9ea2ea
title: Explore the Modeler Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_installation_explore_the_workspace.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_explore_the_workspace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92d4a97a40fd6444d63d0c3ae7d63287f2bf18a46e2b2fd3baf1a34e7cb34173
description: Your Modeler workspace contains a structure built by the Modeler CLI that holds the contracts and other artifacts. The workspace also contains other local configuration data that are required for the workspace or for generating output of the VS Code based Modeler build processes.
products:
  - Consumer Goods
release: "264"
---
# Explore the Modeler Workspace

Your Modeler workspace contains a structure built by the Modeler CLI that holds the contracts and other artifacts. The workspace also contains other local configuration data that are required for the workspace or for generating output of the VS Code based Modeler build processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

When you create a Modeler workspace, here’s the high-level structure and contents of the Modeler workspace:

- appl: This is the application folder.
    - build: The application build folder contains generator and validator results. This folder also stores the deployment.zip created by the generator when you run the package command.
        - app: This folder contains the clockwork, externalFiles, and replicationFiles directories.
        - localeSnippets
    - config: This is the application configuration folder.
        - config.json: This file contains the settings for both simulator and framework. For example, salesforce connection data, the unique ID of your Modeler workspace, and the simulator port.
    - data: The application data folder contains runtime information.
- branch.config.json: This file contains configuration settings to manage and customize the behavior of individual branches within a project. This configuration is applicable for a branch.
    - `USE_LATEST_XSD_VALIDATIONS` - Configure the auto-completion capability in combination with the XML Language Support extension by Red Hat. This setting determines the XSD validations to use when the generator builds or validates contracts and the XSD files to link to the contract types in the $workspace/.vscode/settings.json file. Set the setting to `true` to enable the dynamic proposal of keywords during contract customization. Default is `false`.
- contractSnippets: This folder contains the templates for commonly used contracts such as business object (BO), datasource (DS), list object(LO), lookup object (LU), print layout (PL), process (PR), UI, and ComplexPricing business logic files. You can easily copy and adapt the template contracts in this directory for customization purposes.
- src: This is the source folder that contains the contract files. As part of the initial set up, extract the core contract files from the Modeler Design Contract zip to this folder. Subsequently, pull or fetch the contracts from the repository that you have set up, such as Git.
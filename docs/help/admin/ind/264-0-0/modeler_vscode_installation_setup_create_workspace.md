---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 564b07d858de874a10b4addb60aca3929f10920b2c9cf58d23b474742588c882
title: Create a Modeler Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_installation_setup_create_workspace.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_setup_create_workspace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ca48eb0fb97036c490ef78bc9b5428cbe253df2aa532dfefc1413833b1e15e1
description: After you set up the repository and branches in Git, create a Modeler workspace on the feature branch that you intend to work on.
products:
  - Consumer Goods
release: "264"
---
# Create a Modeler Workspace

After you set up the repository and branches in Git, create a Modeler workspace on the feature branch that you intend to work on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7154e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7154e63 ">To create a workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7154e63 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

1. To set up your Modeler workspace, create a working directory on a feature branch.
2. Open a Terminal or console window from the new directory, and run `sf modeler workspace create`.

You get a confirmation message that the Modeler workspace is created successfully.
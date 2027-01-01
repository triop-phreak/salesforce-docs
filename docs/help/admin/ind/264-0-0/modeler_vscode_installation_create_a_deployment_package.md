---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47fc57210d5c069ac5ed0d8742ba9a76b7ca8d087ae5a6bdadbe998ddd1bf639
title: Create a Deployment Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_installation_create_a_deployment_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_create_a_deployment_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0023e3eda76146c86bc8c7d92e079bc537b8474f76aa517b5cbc27c4f6177f19
description: The Modeler deployment package contains the runtime artifacts (RTAs) required to deploy the CG Cloud offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Create a Deployment Package

The Modeler deployment package contains the runtime artifacts (RTAs) required to deploy the CG Cloud offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66555e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66555e63 ">To create a deployment package</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66555e63 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

Create a deployment package to upload to and use with a Salesforce org for device tests and to publish updates to the offline mobile app. A successful last build of your Modeler workspace is a prerequisite for this action.

To create a deployment package, run the `sf modeler workspace package` command from your workspace.

Alternatively, run the `sf mdl package` alias command.

The deployment package is saved at $workspace/appl/build. Register the deployment zip in the Sync Management app in Salesforce and publish the customization changes to the Consumer Goods offline mobile app users.
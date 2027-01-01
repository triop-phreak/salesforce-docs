---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1175bb54e1fa7b3b4422d0fde0efff6e567505605ce52f7b3a51aee98a72564f
title: Update Modeler CLI Plugin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_installation_update_modeler_salesforce_cli_plugin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_update_modeler_salesforce_cli_plugin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bda544152306af1aa0bb022e13412ef35d118596f062cd7eec91c9f4fe069747
description: Update your Modeler CLI plugin to take advantage of the new and enhanced capabilities in the product. When a new version of the Modeler CLI plugin is available, a notification appears as a log message in the CLI console and you can run a command and update the plugin.
products:
  - Consumer Goods
release: "264"
---
# Update Modeler CLI Plugin

Update your Modeler CLI plugin to take advantage of the new and enhanced capabilities in the product. When a new version of the Modeler CLI plugin is available, a notification appears as a log message in the CLI console and you can run a command and update the plugin.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28831e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28831e62 ">To update Modeler CLI plugin</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28831e62 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Ensure that the Modeler CLI plugin is installed and working on your machine
- Verify the current installed version of your plugin and modules. To know the version of the Modeler plugin that you’re currently using, run: `sf plugins inspect @ind-rcg/modeler-sfdx-cli-plugin`

1. To install the latest Modeler CLI plugin, run: `sf plugins install @ind-rcg/modeler-sfdx-cli-plugin@latest`
2. To verify that the updated version of the Modeler CLI plugin is installed, run: `sf plugins`
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57650a95843814908a73d25d5b5657c68263ac404eafa4b9661579938f30b00d
title: Helpful Commands
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_installation_helpful_commands.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_helpful_commands.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dbaa29d5574210be65eca00348a06c76ec962a37ac5b8bd3855df8e92d32a49
description: Here’s a quick reference list of the Visual Studio (VS) Code Based Modeler CLI commands.
products:
  - Consumer Goods
release: "264"
---
# Helpful Commands

Here’s a quick reference list of the Visual Studio (VS) Code Based Modeler CLI commands.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

To view the complete list of VS Code Based Modeler CLI commands, run `sf modeler workspace --help`.

This table lists the commonly used VS Code Based Modeler CLI commands and other useful commands:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21386e71">Command</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21386e74">Alias/Short&nbsp;Command</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21386e77">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e71 ">
              <code>sf modeler workspace create</code>
            </td>

            <td data-label="Alias/Short&nbsp;Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e74 ">—</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e77 ">Creates a Modeler workspace.</td>

          </tr>
          <tr class="">
            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e71 ">
              <code>sf modeler workspace upgrade</code>
            </td>

            <td data-label="Alias/Short&nbsp;Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e74 ">—</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e77 ">Updates your installed version of the Modeler CLI plugin with the latest
              version of the plugin.</td>

          </tr>
          <tr class="">
            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e71 ">
              <code>sf modeler workspace server start</code>
            </td>

            <td data-label="Alias/Short&nbsp;Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e74 ">
              <ul>
                <li>
                  <code>sf mdl ws server start</code>
                </li>

                <li>
                  <code>sf mdl ws simulate</code>
                </li>

                <li>
                  <code>sf mdl simulate</code>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e77 ">Starts the server to simulate the application. </td>

          </tr>
          <tr class="">
            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e71 ">
              <code>sf modeler workspace add</code>
            </td>

            <td data-label="Alias/Short&nbsp;Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e74 ">
              <ul>
                <li>
                  <code>sf mdl ws add</code>
                </li>

                <li>
                  <code>sf mdl add</code>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e77 ">Adds resources to local workspace by using existing snippets. Default
              parameters are type, name, and module.</td>

          </tr>
          <tr class="">
            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e71 ">
              <code>sf modeler workspace build</code>
            </td>

            <td data-label="Alias/Short&nbsp;Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e74 ">
              <ul>
                <li>
                  <code>sf mdl ws build </code>
                </li>

                <li>
                  <code>sf mdl build</code>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e77 ">Builds a workspace.</td>

          </tr>
          <tr class="">
            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e71 ">
              <code>sf modeler workspace package</code>
            </td>

            <td data-label="Alias/Short&nbsp;Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e74 ">
              <ul>
                <li>
                  <code>sf mdl ws package </code>
                </li>

                <li>
                  <code>sf mdl package</code>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e77 ">Creates a deployment package of a workspace. The deployment package is found in
              $workspace/appl/build</td>

          </tr>
          <tr class="">
            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e71 ">
              <code>sf modeler workspace cleanup</code>
            </td>

            <td data-label="Alias/Short&nbsp;Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e74 ">
              <ul>
                <li>
                  <code>sf mdl ws cleanup</code>
                </li>

                <li>
                  <code>sf mdl ws clean</code>
                </li>

                <li>
                  <code>sf mdl cleanup</code>
                </li>

                <li>
                  <code>sf mdl clean</code>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e77 ">Cleans a workspace.</td>

          </tr>
          <tr class="">
            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e71 ">
              <code>sf modeler workspace refreshLocale</code>
            </td>

            <td data-label="Alias/Short&nbsp;Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e74 ">—</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e77 ">Refreshes locale translation in a workspace.</td>

          </tr>
          <tr class="">
            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e71 ">
              <code>sf modeler workspace utils importContracts -i &lt;value&gt; [—json] [-p
                  &lt;value&gt;] [-c]</code>
            </td>

            <td data-label="Alias/Short&nbsp;Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e74 ">—</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e77 ">Transforms and imports contracts from Modeler Contract Package (MCP) to a VS
              Code based Modeler workspace. See Import Contracts to Modeler Workspace.</td>

          </tr>
          <tr class="">
            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e71 ">
              <code>sf modeler workspace utils base64encode</code>
            </td>

            <td data-label="Alias/Short&nbsp;Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e74 ">—</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e77 ">Generates the encoded Base-64 string of PNG or SVG image files.</td>

          </tr>
          <tr class="">
            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e71 ">
              <code>sf modeler workspace utils migrateContracts</code>
            </td>

            <td data-label="Alias/Short&nbsp;Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e74 ">—</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e77 ">Migrates the Modeler workspace. The migration process transforms business logic
              XML contracts to JavaScript files (bl.js), validates <code>pagePattern</code>,
              <code>bindingMode</code>, and <code>actionType</code> attribute values in
              process and UI contracts, and removes XML namespace specifications present in
              contracts from Windows Server based Modeler contracts.
            </td>

          </tr>
          <tr class="">
            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e71 ">
              <code>sf modeler workspace validate</code>
            </td>

            <td data-label="Alias/Short&nbsp;Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e74 ">
              <ul>
                <li>
                  <code>sf mdl ws validate</code>
                </li>

                <li>
                  <code>sf mdl validate</code>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e77 ">Validates the contracts in a workspace.</td>

          </tr>
          <tr class="">
            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e71 ">
              <code>sf plugins uninstall &lt;plugin_name&gt;</code>
            </td>

            <td data-label="Alias/Short&nbsp;Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e74 ">—</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e77 ">Uninstalls the specified Salesforce plugin.</td>

          </tr>
          <tr class="">
            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e71 ">
              <code>sf plugins</code>
            </td>

            <td data-label="Alias/Short&nbsp;Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e74 ">—</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e77 ">Lists all plugins currently installed on your system.</td>

          </tr>
          <tr class="">
            <td data-label="Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e71 ">
              <code>sf plugins update</code>
            </td>

            <td data-label="Alias/Short&nbsp;Command" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e74 ">—</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21386e77 ">Updates the plugins currently installed on your system.</td>

          </tr>
        </tbody>
      </table>
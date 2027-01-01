---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ebb2107f4376c66bf5b0895ce4e540038e10d58871da9f470f233ba27c623db
title: Filter Admin Console Tiles by User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_console_filter_tiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_console_filter_tiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b640035b23f4f1eea7bb87008f5a4a16c87f9edac787c388396d46e5a3b42340
description: Show users only the tiles they need in the Admin Console by turning on the Filter Admin Console Tiles Based On User Permissions setting. The setting is available on the Life Sciences Customer Engagement Setup page. The setting currently doesn't impact all tiles in the Admin Console.
products:
  - Life Sciences
release: "264"
---
# Filter Admin Console Tiles by User Permissions

Show users only the tiles they need in the Admin Console by turning on the Filter Admin Console Tiles Based On User Permissions setting. The setting is available on the Life Sciences Customer Engagement Setup page. The setting currently doesn't impact all tiles in the Admin Console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Filter Admin Console Tiles Based On User Permissions setting on the Life Sciences Customer Engagement Setup page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_filter_admin_console_tiles.png)

When the Filter Admin Console Tiles Based On User Permissions setting is off, all users who can access the Admin Console can also access all tiles. When this setting is turned on, only the users assigned with specific user permissions can access the respective tiles.

## User Permissions for Each Tile

Review which user permissions are necessary to access a specific tile or tab within a tile. The tiles and tabs listed in this table are the only ones with feature-specific permissions that control tile/tab access.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75906e80">Parent Tile</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75906e83">Tab Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75906e86">User Permission</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parent Tile" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e80 ">Component Library</td>

            <td data-label="Tab Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e83 ">
              <ul>
                <li>Dynamic Tree View Component Configurations</li>

                <li>Dynamic Tree View Object Configurations</li>

              </ul>
            </td>

            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e86 ">Manage Life Sciences Component Library</td>

          </tr>
          <tr class="">
            <td data-label="Parent Tile" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e80 ">Mobile</td>

            <td data-label="Tab Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e83 ">
              <ul>
                <li>Metadata Cache</li>

                <li>Profile Based App Settings</li>

                <li>Object Metadata Cache Configuration</li>

                <li>Application Settings</li>

                <li>UI Settings</li>

              </ul>
            </td>

            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e86 ">Manage Life Sciences Mobile Metadata</td>

          </tr>
          <tr class="">
            <td data-label="Parent Tile" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e80 ">Error Log Management</td>

            <td data-label="Tab Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e83 ">
              <ul>
                <li>Logs</li>

                <li>Log Settings</li>

              </ul>
            </td>

            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e86 ">Manage Life Sciences Error Logs</td>

          </tr>
          <tr class="">
            <td data-label="Parent Tile" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e80 ">Quick and Custom Action Administration</td>

            <td data-label="Tab Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e83 ">
              <ul>
                <li>Quick Actions</li>

                <li>Custom Actions</li>

              </ul>
            </td>

            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e86 ">Manage Life Sciences Quick and Custom Actions</td>

          </tr>
          <tr class="">
            <td data-label="Parent Tile" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e80 ">Reports And Dashboards</td>

            <td data-label="Tab Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e83 ">Reports And Dashboards Settings</td>

            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e86 ">Manage Life Sciences Reports and Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="Parent Tile" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e80 ">Synchronization</td>

            <td data-label="Tab Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e83 ">
              <ul>
                <li>Transactions</li>

                <li>Mobile Sync Settings</li>

                <li>Sync Processor Settings</li>

              </ul>
            </td>

            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e86 ">Manage Life Sciences Mobile Sync</td>

          </tr>
          <tr class="">
            <td data-label="Parent Tile" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e80 ">Trigger Handler Administration</td>

            <td data-label="Tab Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e83 ">Trigger Handlers</td>

            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e86 ">Manage Life Sciences Trigger Handlers</td>

          </tr>
          <tr class="">
            <td data-label="Parent Tile" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e80 ">Workflow Configuration</td>

            <td data-label="Tab Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e83 ">
              <ul>
                <li>Workflow Paths</li>

                <li>Workflow Actions</li>

                <li>Stage Objects</li>

                <li>Custom Scripts</li>

              </ul>
            </td>

            <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d75906e86 ">Manage Life Sciences Workflows</td>

          </tr>
        </tbody>
      </table>

The other tiles and tabs in the Admin Console are accessible when the Gives users access to Customer Engagement features user permission is assigned to a user. Additional filtering based on content or type (for example, hierarchy-style settings) is not available.
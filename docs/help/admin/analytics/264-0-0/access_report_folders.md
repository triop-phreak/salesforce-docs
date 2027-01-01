---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d32d4be89526fb4fb160084c716dfbefe66308eed9f592dee09245d05fee0c60
title: Access to Report Folders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/access_report_folders.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.access_report_folders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07750b72dd83c43885c102c742fbc1ff8687b652bcb52f05bbeef3f9618436e5
description: Folder access is controlled by permissions. Users must have certain permissions to access public, hidden, or shared report folders.
products:
  - Cross Cloud
release: "264"
---
# Access to Report Folders

Folder access is controlled by permissions. Users must have certain permissions to access public, hidden, or shared report folders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and
            Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: all editions except <strong>Database.com</strong></p>
            <p style="margin-bottom:0;">Report folders not available
              in: <strong>Contact Manager</strong>, <strong>Essentials</strong>, <strong>Group</strong>, and <strong>Personal</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

The following tables show the permissions that users must have to access the three different types of report folders: public, hidden, and shared.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note The “View Reports in Public Folders” permission is available only in organizations with enhanced sharing for reports and dashboards. Organizations without enhanced sharing for reports and dashboards use “View All Data.”

Public Folders

The following permissions apply to folders with these visibility settings:

- This folder is accessible by all users, including portal users
- This folder is accessible by all users, except for portal users

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:20%">
                <col style="width:40%">
                <col style="width:40%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47277e89">Access Level</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47277e91">Permissions to Access Read-Only Folders</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47277e93">Permissions to Access Read/Write Folders</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e89 ">Read</td>
                  <td data-label="Permissions to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e91 ">
                    <p><em>Any</em> of the following:</p>
                    <ul>
                      <li>“View Reports in Public Folders”</li>
                      <li>“Run Reports”</li>
                      <li>“Manage Public Reports”</li>
                      <li>“View All Data”</li>
                    </ul>
                  </td>
                  <td data-label="Permissions to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e93 ">
                    <p><em>Any</em> of the following:</p>
                    <ul>
                      <li>“Run Reports”</li>
                      <li>“Manage Public Reports”</li>
                      <li>“View All Data”</li>
                    </ul>
                  </td>
                </tr>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e89 ">Write New</td>
                  <td data-label="Permissions to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e91 ">“Manage Public Reports”</td>
                  <td data-label="Permissions to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e93 ">“Create and Customize Reports”</td>
                </tr>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e89 ">Modify/Delete</td>
                  <td data-label="Permissions to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e91 ">“Manage Public Reports”</td>
                  <td data-label="Permissions to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e93 ">“Manage Public Reports”</td>
                </tr>
              </tbody>
            </table>

Hidden Folders

The following permissions apply to folders that have this visibility setting:

- This folder is hidden from all users

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:20%">
                <col style="width:40%">
                <col style="width:40%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47277e154">Access Level</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47277e156">Permissions to Access Read-Only Folders</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47277e158">Permissions to Access Read/Write Folders</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e154 ">Read</td>
                  <td data-label="Permissions to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e156 ">
                    <p><em>Any</em> of the following:</p>
                    <ul>
                      <li>“View Reports in Public Folders”</li>
                      <li>“View All Data”</li>
                    </ul>
                  </td>
                  <td data-label="Permissions to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e158 ">“View All Data”</td>
                </tr>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e154 ">Write New</td>
                  <td data-label="Permissions to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e156 ">“Manage Public Reports”</td>
                  <td data-label="Permissions to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e158 ">“Manage Public Reports”</td>
                </tr>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e154 ">Modify/Delete</td>
                  <td data-label="Permissions to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e156 ">“Manage Public Reports”</td>
                  <td data-label="Permissions to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e158 ">“Manage Public Reports”</td>
                </tr>
              </tbody>
            </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note The Hidden Folders setting is available only in organizations without enhanced sharing for reports and dashboards. The equivalent for organizations with enhanced sharing for reports and dashboards is a folder with no sharing settings set, that is, a folder that’s not explicitly shared with anyone.

Shared Folders

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:20%">
                <col style="width:40%">
                <col style="width:40%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47277e202">Access Level</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47277e204">Permissions to Access Read-Only Folders</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47277e206">Permissions to Access Read/Write Folders</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e202 ">Read</td>
                  <td data-label="Permissions to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e204 ">
                    <p><em>Any</em> of the following:</p>
                    <ul>
                      <li>“View Reports in Public Folders”</li>
                      <li>“Run Reports” (for shared users)</li>
                      <li>“Manage Public Reports”</li>
                      <li>“View All Data”</li>
                    </ul>
                  </td>
                  <td data-label="Permissions to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e206 ">
                    <p><em>Any</em> of the following:</p>
                    <ul>
                      <li>“Run Reports” (for shared users)</li>
                      <li>“Manage Public Reports” (for shared users)</li>
                      <li>“View All Data”</li>
                    </ul>
                  </td>
                </tr>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e202 ">Write New</td>
                  <td data-label="Permissions to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e204 ">“Manage Public Reports”</td>
                  <td data-label="Permissions to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e206 ">“Create and Customize Reports” (for shared users)</td>
                </tr>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e202 ">Modify/Delete</td>
                  <td data-label="Permissions to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e204 ">“Manage Public Reports”</td>
                  <td data-label="Permissions to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d47277e206 ">“Manage Public Reports”</td>
                </tr>
              </tbody>
            </table>

#### See Also

- [Enhanced Folder Sharing for Reports and Dashboards](https://help.salesforce.com/s/articleView?id=analytics.analytics_sharing_enable.htm&release=264.0.0&type=5 "Enhanced folder sharing introduces new user permissions and changes each user’s access to existing reports and dashboards.")
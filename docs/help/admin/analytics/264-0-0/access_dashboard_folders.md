---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d55068e4037f8fbfe9412d72f0135a7910318adc61a4624da7bca1f7c63b73d9
title: Access to Dashboard Folders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/access_dashboard_folders.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.access_dashboard_folders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4d23adecd64b35682cb1545a6ec1b12e0cff525f2af5f425cbedd83292fbfb5
description: Permissions control folder access. Users must have certain permissions to access public, hidden, or shared dashboard folders.
products:
  - Cross Cloud
release: "264"
---
# Access to Dashboard Folders

Permissions control folder access. Users must have certain permissions to access public, hidden, or shared dashboard folders.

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
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31803e100">Access Level</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31803e103">Permissions Needed to Access Read-Only Folders</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31803e106">Permissions Needed to Access Read/Write Folders</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e100 ">Read</td>

                  <td data-label="Permissions Needed to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e103 ">Run Reports</td>

                  <td data-label="Permissions Needed to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e106 ">Run Reports</td>

                </tr>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e100 ">Write New</td>

                  <td data-label="Permissions Needed to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e103 ">
                    <p>All of the following:</p>
                    <ul>
                      <li>Run Reports</li>
                      <li>Manage Dashboards</li>
                      <li>View All Data</li>
                    </ul>
                  </td>

                  <td data-label="Permissions Needed to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e106 ">
                    <p>Both of the following:</p>
                    <ul>
                      <li>Run Reports</li>
                      <li>Manage Dashboards</li>
                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e100 ">Modify/Delete</td>

                  <td data-label="Permissions Needed to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e103 ">
                    <p>All of the following:</p>
                    <ul>
                      <li>Run Reports</li>
                      <li>Manage Dashboards</li>
                      <li>View All Data</li>
                    </ul>
                  </td>

                  <td data-label="Permissions Needed to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e106 ">
                    <p>All of the following:</p>
                    <ul>
                      <li>Run Reports</li>
                      <li>Manage Dashboards</li>
                      <li>View All Data</li>
                    </ul>
                  </td>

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
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31803e209">Access Level</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31803e212">Permissions Needed to Access Read-Only Folders</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31803e215">Permissions Needed to Access Read/Write Folders</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e209 ">Read</td>

                  <td data-label="Permissions Needed to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e212 ">
                    <p>Both of the following:</p>
                    <ul>
                      <li>Run Reports</li>
                      <li>View All Data</li>
                    </ul>
                  </td>

                  <td data-label="Permissions Needed to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e215 ">
                    <p>Both of the following:</p>
                    <ul>
                      <li>Run Reports</li>
                      <li>View All Data</li>
                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e209 ">Write New</td>

                  <td data-label="Permissions Needed to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e212 ">
                    <p>All of the following:</p>
                    <ul>
                      <li>Run Reports</li>
                      <li>Manage Dashboards</li>
                      <li>View All Data</li>
                    </ul>
                  </td>

                  <td data-label="Permissions Needed to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e215 ">
                    <p>All of the following:</p>
                    <ul>
                      <li>Run Reports</li>
                      <li>Manage Dashboards</li>
                      <li>View All Data</li>
                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e209 ">Modify/Delete</td>

                  <td data-label="Permissions Needed to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e212 ">
                    <p>All of the following:</p>
                    <ul>
                      <li>Run Reports</li>
                      <li>Manage Dashboards</li>
                      <li>View All Data</li>
                    </ul>
                  </td>

                  <td data-label="Permissions Needed to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e215 ">
                    <p>All of the following:</p>
                    <ul>
                      <li>Run Reports</li>
                      <li>Manage Dashboards</li>
                      <li>View All Data</li>
                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>

Shared Folders

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:20%">
                <col style="width:40%">
                <col style="width:40%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31803e322">Access Level</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31803e325">Permissions Needed to Access Read-Only Folders</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31803e328">Permissions Needed to Access Read/Write Folders</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e322 ">Read</td>

                  <td data-label="Permissions Needed to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e325 ">Run Reports</td>

                  <td data-label="Permissions Needed to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e328 ">Run Reports</td>

                </tr>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e322 ">Write New</td>

                  <td data-label="Permissions Needed to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e325 ">
                    <p>All of the following:</p>
                    <ul>
                      <li>Run Reports</li>
                      <li>Manage Dashboards</li>
                      <li>View All Data</li>
                    </ul>
                  </td>

                  <td data-label="Permissions Needed to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e328 ">
                    <p>Both of the following:</p>
                    <ul>
                      <li>Run Reports</li>
                      <li>Manage Dashboards</li>
                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e322 ">Modify/Delete</td>

                  <td data-label="Permissions Needed to Access Read-Only Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e325 ">
                    <p>All of the following:</p>
                    <ul>
                      <li>Run Reports</li>
                      <li>Manage Dashboards</li>
                      <li>View All Data</li>
                    </ul>
                  </td>

                  <td data-label="Permissions Needed to Access Read/Write Folders" class="slds-cell-wrap" style="vertical-align:top;" headers="d31803e328 ">
                    <p>All of the following:</p>
                    <ul>
                      <li>Run Reports</li>
                      <li>Manage Dashboards</li>
                      <li>View All Data</li>
                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>
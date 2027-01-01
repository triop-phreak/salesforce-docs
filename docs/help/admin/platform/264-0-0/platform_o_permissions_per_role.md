---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fba6d87287362b2feef1fcbd39165a38c6ebf482b594314299f091f3e486f00
title: Roles & Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_permissions_per_role.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_permissions_per_role.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d1fa5da76cf8a8f87cbabe7580a1b834091e90c0aac006f9d94a142548d2c59
description: The available permissions depend on the user's role. With the exceptions of Master Admin, Security Admin, and Account Level Audit-Log-Viewers, permissions are limited within the users' Business Units.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Roles & Permissions

The available permissions depend on the user's role. With the exceptions of Master Admin, Security Admin, and Account Level Audit-Log-Viewers, permissions are limited within the users' Business Units.

## Services and Data

       
| Role/Permission | Manage Service (Production) | Manage Service (Sandbox) | Delete Service | Add Service to Business Unit | Download Data from Service | Export Data from Service (Production) | Export Data from Service (Sandbox) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Viewer |  |  |  |  |  |  |  |
| Read Only |  |  |  |  | ✔ | ✔ | ✔ |
| Seeder |  | ✔ |  | ✔ | ✔ |  | ✔ |
| Developer |  | ✔ |  | ✔ | ✔ |  | ✔ |
| DevOps |  | ✔ | ✔ | ✔ | ✔ |  | ✔ |
| Admin | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |
| Master Admin | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |
| Audit-Log-Viewer (Account Level) |  |  |  |  |  |  |  |
| Audit-Log-Viewer (Business Unit Level) |  |  |  |  |  |  |  |
| Security Admin |  |  |  |  |  |  |  |

## Account and Audit

     
| Role/Permission | View Account and Security Settings | Manage Account and Security Settings | View Account Level Audit Logs | View BU Level Audit Logs | Submit Data Privacy Requests |
| --- | --- | --- | --- | --- | --- |
| Viewer |  |  |  |  |  |
| Read Only |  |  |  |  |  |
| Seeder |  |  |  |  |  |
| Developer |  |  |  |  |  |
| DevOps |  |  |  |  |  |
| Admin | ✔ |  | ✔ | ✔ | ✔ |
| Master Admin | ✔ | ✔ | ✔ | ✔ | ✔ |
| Audit-Log-Viewer (Account Level) |  |  | ✔ | ✔ |  |
| Audit-Log-Viewer (Business Unit Level) |  |  |  | ✔ |  |
| Security Admin | ✔ | ✔ |  |  |  |

## User and BU Management

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:11.11111111111111%">
          <col style="width:11.11111111111111%">
          <col style="width:11.11111111111111%">
          <col style="width:11.11111111111111%">
          <col style="width:11.11111111111111%">
          <col style="width:11.11111111111111%">
          <col style="width:11.11111111111111%">
          <col style="width:11.11111111111111%">
          <col style="width:11.11111111111111%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e674">Role/Permission</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e677">Create new user</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e680">Delete/Disable User</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e683">Manage users and their roles</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e686">Replace Master Admin</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e690">Create new Business Unit</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e693">Manage Business Unit</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e696">Add Service to Business Unit</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e699">Move Service between Business Units</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e674 ">Viewer</td>

            <td data-label="Create new user" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e677 "> </td>

            <td data-label="Delete/Disable User" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e680 "> </td>

            <td data-label="Manage users and their roles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e683 "> </td>

            <td data-label="Replace Master Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e686 "> </td>

            <td data-label="Create new Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e690 "> </td>

            <td data-label="Manage Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e693 "> </td>

            <td data-label="Add Service to Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e696 "> </td>

            <td data-label="Move Service between Business Units" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e699 "> </td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e674 ">Read Only</td>

            <td data-label="Create new user" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e677 "> </td>

            <td data-label="Delete/Disable User" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e680 "> </td>

            <td data-label="Manage users and their roles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e683 "> </td>

            <td data-label="Replace Master Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e686 "> </td>

            <td data-label="Create new Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e690 "> </td>

            <td data-label="Manage Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e693 "> </td>

            <td data-label="Add Service to Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e696 "> </td>

            <td data-label="Move Service between Business Units" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e699 "> </td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e674 ">Seeder</td>

            <td data-label="Create new user" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e677 "> </td>

            <td data-label="Delete/Disable User" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e680 "> </td>

            <td data-label="Manage users and their roles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e683 "> </td>

            <td data-label="Replace Master Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e686 "> </td>

            <td data-label="Create new Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e690 "> </td>

            <td data-label="Manage Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e693 "> </td>

            <td data-label="Add Service to Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e696 "> </td>

            <td data-label="Move Service between Business Units" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e699 "> </td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e674 ">Developer</td>

            <td data-label="Create new user" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e677 "> </td>

            <td data-label="Delete/Disable User" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e680 "> </td>

            <td data-label="Manage users and their roles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e683 "> </td>

            <td data-label="Replace Master Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e686 "> </td>

            <td data-label="Create new Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e690 "> </td>

            <td data-label="Manage Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e693 "> </td>

            <td data-label="Add Service to Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e696 "> </td>

            <td data-label="Move Service between Business Units" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e699 "> </td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e674 ">DevOps</td>

            <td data-label="Create new user" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e677 "> </td>

            <td data-label="Delete/Disable User" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e680 "> </td>

            <td data-label="Manage users and their roles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e683 "> </td>

            <td data-label="Replace Master Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e686 "> </td>

            <td data-label="Create new Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e690 "> </td>

            <td data-label="Manage Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e693 "> </td>

            <td data-label="Add Service to Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e696 "> </td>

            <td data-label="Move Service between Business Units" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e699 "> </td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e674 ">Admin</td>

            <td data-label="Create new user" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e677 ">✔</td>

            <td data-label="Delete/Disable User" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e680 "> </td>

            <td data-label="Manage users and their roles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e683 ">✔</td>

            <td data-label="Replace Master Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e686 "> </td>

            <td data-label="Create new Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e690 "> </td>

            <td data-label="Manage Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e693 ">✔</td>

            <td data-label="Add Service to Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e696 ">✔</td>

            <td data-label="Move Service between Business Units" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e699 ">
              <p>✔</p>
              <p style="margin-bottom:0;">* Only if Admin in both BUs</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e674 ">Master Admin</td>

            <td data-label="Create new user" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e677 ">✔</td>

            <td data-label="Delete/Disable User" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e680 ">✔</td>

            <td data-label="Manage users and their roles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e683 ">✔</td>

            <td data-label="Replace Master Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e686 ">✔</td>

            <td data-label="Create new Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e690 ">✔</td>

            <td data-label="Manage Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e693 ">✔</td>

            <td data-label="Add Service to Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e696 ">✔</td>

            <td data-label="Move Service between Business Units" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e699 ">✔</td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e674 ">Audit-Log-Viewer (Account Level)</td>

            <td data-label="Create new user" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e677 "> </td>

            <td data-label="Delete/Disable User" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e680 "> </td>

            <td data-label="Manage users and their roles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e683 "> </td>

            <td data-label="Replace Master Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e686 "> </td>

            <td data-label="Create new Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e690 "> </td>

            <td data-label="Manage Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e693 "> </td>

            <td data-label="Add Service to Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e696 "> </td>

            <td data-label="Move Service between Business Units" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e699 "> </td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e674 ">Audit-Log-Viewer (Business Unit Level)</td>

            <td data-label="Create new user" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e677 "> </td>

            <td data-label="Delete/Disable User" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e680 "> </td>

            <td data-label="Manage users and their roles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e683 "> </td>

            <td data-label="Replace Master Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e686 "> </td>

            <td data-label="Create new Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e690 "> </td>

            <td data-label="Manage Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e693 "> </td>

            <td data-label="Add Service to Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e696 "> </td>

            <td data-label="Move Service between Business Units" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e699 "> </td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e674 ">Security Admin</td>

            <td data-label="Create new user" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e677 ">✔</td>

            <td data-label="Delete/Disable User" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e680 ">✔</td>

            <td data-label="Manage users and their roles" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e683 ">✔</td>

            <td data-label="Replace Master Admin" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e686 ">✔</td>

            <td data-label="Create new Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e690 "> </td>

            <td data-label="Manage Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e693 "> </td>

            <td data-label="Add Service to Business Unit" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e696 "> </td>

            <td data-label="Move Service between Business Units" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e699 "> </td>

          </tr>
        </tbody>
      </table>

## Backup & Recover

       
| Role/Permission | Abort Backup (Production) | Run Manual Backup (Production) | Run Manual Backup (Sandbox) | Submit Find job | Submit Compare job | Preview Restore job | Submit Restore job |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Viewer |  |  |  | ✔ | ✔ | ✔ |  |
| Read Only |  |  |  | ✔ | ✔ | ✔ |  |
| Seeder |  |  | ✔ |  |  | ✔ |  |
| Developer |  |  | ✔ |  |  | ✔ | ✔ |
| DevOps |  | ✔ | ✔ |  |  | ✔ | ✔ |
| Admin | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |
| Master Admin | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |
| Audit-Log-Viewer (Account Level) |  |  |  |  |  |  |  |
| Audit-Log-Viewer (Business Unit Level) |  |  |  |  |  |  |  |
| Security Admin |  |  |  |  |  |  |  |

## Accelerate

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:8.333333333333332%">
          <col style="width:8.333333333333332%">
          <col style="width:8.333333333333332%">
          <col style="width:8.333333333333332%">
          <col style="width:8.333333333333332%">
          <col style="width:8.333333333333332%">
          <col style="width:8.333333333333332%">
          <col style="width:8.333333333333332%">
          <col style="width:8.333333333333332%">
          <col style="width:8.333333333333332%">
          <col style="width:8.333333333333332%">
          <col style="width:8.333333333333332%">
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e1407">Role/Permission</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e1410">Seed Sandboxes using no prod data templates</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e1413">Seed Sandboxes using templates of services with prod data and no associated
              anonymization template</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e1416">Manage seeding no prod data templates</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e1419">Manage seeding templates of services with prod data and no associated anonymization
              template</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e1423">View seeding templates' configuration and schema</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e1426">View seeds activity, reports, and download log files</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e1429">Export seeding template objects hierarchy</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e1432">Import seeding template objects hierarchy</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e1435">Preview Anonymization templates</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e1438">Manage Anonymization templates</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e1442">Preview Anonymization jobs</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d72257e1445">Submit Anonymization jobs</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1407 ">Viewer</td>

            <td data-label="Seed Sandboxes using no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1410 "> </td>

            <td data-label="Seed Sandboxes using templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1413 "> </td>

            <td data-label="Manage seeding no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1416 "> </td>

            <td data-label="Manage seeding templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1419 "> </td>

            <td data-label="View seeding templates' configuration and schema" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1423 ">✔</td>

            <td data-label="View seeds activity, reports, and download log files" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1426 ">
              <p>✔</p>
              <p style="margin-bottom:0;">*Except downloading log files</p>
            </td>

            <td data-label="Export seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1429 "> </td>

            <td data-label="Import seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1432 "> </td>

            <td data-label="Preview Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1435 ">✔</td>

            <td data-label="Manage Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1438 "> </td>

            <td data-label="Preview Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1442 ">✔</td>

            <td data-label="Submit Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1445 "> </td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1407 ">Read Only</td>

            <td data-label="Seed Sandboxes using no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1410 "> </td>

            <td data-label="Seed Sandboxes using templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1413 "> </td>

            <td data-label="Manage seeding no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1416 "> </td>

            <td data-label="Manage seeding templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1419 "> </td>

            <td data-label="View seeding templates' configuration and schema" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1423 ">✔</td>

            <td data-label="View seeds activity, reports, and download log files" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1426 ">✔</td>

            <td data-label="Export seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1429 ">✔</td>

            <td data-label="Import seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1432 "> </td>

            <td data-label="Preview Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1435 ">✔</td>

            <td data-label="Manage Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1438 "> </td>

            <td data-label="Preview Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1442 ">✔</td>

            <td data-label="Submit Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1445 "> </td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1407 ">Seeder</td>

            <td data-label="Seed Sandboxes using no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1410 ">✔</td>

            <td data-label="Seed Sandboxes using templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1413 "> </td>

            <td data-label="Manage seeding no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1416 "> </td>

            <td data-label="Manage seeding templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1419 "> </td>

            <td data-label="View seeding templates' configuration and schema" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1423 ">✔</td>

            <td data-label="View seeds activity, reports, and download log files" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1426 ">✔</td>

            <td data-label="Export seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1429 ">✔</td>

            <td data-label="Import seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1432 "> </td>

            <td data-label="Preview Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1435 ">✔</td>

            <td data-label="Manage Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1438 "> </td>

            <td data-label="Preview Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1442 "> </td>

            <td data-label="Submit Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1445 "> </td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1407 ">Developer</td>

            <td data-label="Seed Sandboxes using no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1410 ">✔</td>

            <td data-label="Seed Sandboxes using templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1413 "> </td>

            <td data-label="Manage seeding no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1416 ">✔</td>

            <td data-label="Manage seeding templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1419 "> </td>

            <td data-label="View seeding templates' configuration and schema" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1423 ">✔</td>

            <td data-label="View seeds activity, reports, and download log files" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1426 ">✔</td>

            <td data-label="Export seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1429 ">✔</td>

            <td data-label="Import seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1432 ">✔</td>

            <td data-label="Preview Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1435 ">✔</td>

            <td data-label="Manage Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1438 "> </td>

            <td data-label="Preview Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1442 ">✔</td>

            <td data-label="Submit Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1445 "> </td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1407 ">DevOps</td>

            <td data-label="Seed Sandboxes using no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1410 ">✔</td>

            <td data-label="Seed Sandboxes using templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1413 ">✔</td>

            <td data-label="Manage seeding no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1416 ">✔</td>

            <td data-label="Manage seeding templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1419 ">✔</td>

            <td data-label="View seeding templates' configuration and schema" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1423 ">✔</td>

            <td data-label="View seeds activity, reports, and download log files" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1426 ">✔</td>

            <td data-label="Export seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1429 ">✔</td>

            <td data-label="Import seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1432 ">✔</td>

            <td data-label="Preview Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1435 ">✔</td>

            <td data-label="Manage Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1438 ">✔</td>

            <td data-label="Preview Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1442 ">✔</td>

            <td data-label="Submit Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1445 ">✔</td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1407 ">Admin</td>

            <td data-label="Seed Sandboxes using no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1410 ">✔</td>

            <td data-label="Seed Sandboxes using templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1413 ">✔</td>

            <td data-label="Manage seeding no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1416 ">✔</td>

            <td data-label="Manage seeding templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1419 ">✔</td>

            <td data-label="View seeding templates' configuration and schema" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1423 ">✔</td>

            <td data-label="View seeds activity, reports, and download log files" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1426 ">✔</td>

            <td data-label="Export seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1429 ">✔</td>

            <td data-label="Import seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1432 ">✔</td>

            <td data-label="Preview Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1435 ">✔</td>

            <td data-label="Manage Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1438 ">✔</td>

            <td data-label="Preview Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1442 ">✔</td>

            <td data-label="Submit Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1445 ">✔</td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1407 ">Master Admin</td>

            <td data-label="Seed Sandboxes using no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1410 ">✔</td>

            <td data-label="Seed Sandboxes using templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1413 ">✔</td>

            <td data-label="Manage seeding no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1416 ">✔</td>

            <td data-label="Manage seeding templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1419 ">✔</td>

            <td data-label="View seeding templates' configuration and schema" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1423 ">✔</td>

            <td data-label="View seeds activity, reports, and download log files" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1426 ">✔</td>

            <td data-label="Export seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1429 ">✔</td>

            <td data-label="Import seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1432 ">✔</td>

            <td data-label="Preview Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1435 ">✔</td>

            <td data-label="Manage Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1438 ">✔</td>

            <td data-label="Preview Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1442 ">✔</td>

            <td data-label="Submit Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1445 ">✔</td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1407 ">Audit-Log-Viewer (Account Level)</td>

            <td data-label="Seed Sandboxes using no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1410 "> </td>

            <td data-label="Seed Sandboxes using templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1413 "> </td>

            <td data-label="Manage seeding no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1416 "> </td>

            <td data-label="Manage seeding templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1419 "> </td>

            <td data-label="View seeding templates' configuration and schema" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1423 "> </td>

            <td data-label="View seeds activity, reports, and download log files" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1426 "> </td>

            <td data-label="Export seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1429 "> </td>

            <td data-label="Import seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1432 "> </td>

            <td data-label="Preview Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1435 "> </td>

            <td data-label="Manage Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1438 "> </td>

            <td data-label="Preview Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1442 "> </td>

            <td data-label="Submit Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1445 "> </td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1407 ">Audit-Log-Viewer (Business Unit Level)</td>

            <td data-label="Seed Sandboxes using no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1410 "> </td>

            <td data-label="Seed Sandboxes using templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1413 "> </td>

            <td data-label="Manage seeding no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1416 "> </td>

            <td data-label="Manage seeding templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1419 "> </td>

            <td data-label="View seeding templates' configuration and schema" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1423 "> </td>

            <td data-label="View seeds activity, reports, and download log files" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1426 "> </td>

            <td data-label="Export seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1429 "> </td>

            <td data-label="Import seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1432 "> </td>

            <td data-label="Preview Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1435 "> </td>

            <td data-label="Manage Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1438 "> </td>

            <td data-label="Preview Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1442 "> </td>

            <td data-label="Submit Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1445 "> </td>

          </tr>
          <tr class="">
            <td data-label="Role/Permission" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1407 ">Security Admin</td>

            <td data-label="Seed Sandboxes using no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1410 "> </td>

            <td data-label="Seed Sandboxes using templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1413 "> </td>

            <td data-label="Manage seeding no prod data templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1416 "> </td>

            <td data-label="Manage seeding templates of services with prod data and no associated anonymization template" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1419 "> </td>

            <td data-label="View seeding templates' configuration and schema" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1423 "> </td>

            <td data-label="View seeds activity, reports, and download log files" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1426 "> </td>

            <td data-label="Export seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1429 "> </td>

            <td data-label="Import seeding template objects hierarchy" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1432 "> </td>

            <td data-label="Preview Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1435 "> </td>

            <td data-label="Manage Anonymization templates" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1438 "> </td>

            <td data-label="Preview Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1442 "> </td>

            <td data-label="Submit Anonymization jobs" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d72257e1445 "> </td>

          </tr>
        </tbody>
      </table>

## Archive

    
| Role/Permission | View status and health of Archive Services | Add, remove and edit services in Business Unit | Import records from other services in Business Unit | Archive Key Management |
| --- | --- | --- | --- | --- |
| Viewer | ✔ |  |  |  |
| Read Only | ✔ |  |  |  |
| Seeder |  |  |  |  |
| Developer | ✔ | ✔ | ✔ |  |
| DevOps | ✔ | ✔ | ✔ |  |
| Admin | ✔ | ✔ | ✔ |  |
| Master Admin |  | ✔ | ✔ | ✔ |
| Audit-Log-Viewer (Account Level) |  |  |  |  |
| Audit-Log-Viewer (Business Unit Level) |  |  |  |  |
| Security Admin |  |  |  |  |
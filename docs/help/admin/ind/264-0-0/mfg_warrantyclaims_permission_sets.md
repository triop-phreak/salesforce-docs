---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54991d14033569ce2c28decdcf5469c3a2ffc8dc4f3606c78737252fdd5b6aca
title: Permissions for Warranty Claims Prebuilt App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warrantyclaims_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warrantyclaims_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 297f457be52391d3f8e770b651e5bbcd1e8d1096eef8e716a84ac15a08c3ee64
description: Assign the appropriate permission sets to give users access to the objects and components of the Warranty Claims prebuilt app. You must also assign users some additional object and system permissions that aren’t included in the permission sets. You can specify these object and system permissions in the users’ profiles. Or, you can clone the standard permission sets, specify the appropriate permissions, and assign the cloned permission sets to users.
products:
  - Manufacturing
release: "264"
---
# Permissions for Warranty Claims Prebuilt App

Assign the appropriate permission sets to give users access to the objects and components of the Warranty Claims prebuilt app. You must also assign users some additional object and system permissions that aren’t included in the permission sets. You can specify these object and system permissions in the users’ profiles. Or, you can clone the standard permission sets, specify the appropriate permissions, and assign the cloned permission sets to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Permission Sets

Assign these permission sets to users based on their persona.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88825e69">Persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88825e72">Permission Sets Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d88825e69 ">Internal users who configure the Warranty Claim prebuilt app</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d88825e72 ">
              <ul>
                <li>Warranty Lifecycle Management Psl</li>

                <li>Omnistudio Admin</li>

                <li>Claims Management Foundation</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d88825e69 ">Internal users who use the Warranty Claim prebuilt app</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d88825e72 ">
              <ul>
                <li>Warranty Lifecycle Management Psl</li>

                <li>Omnistudio User</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d88825e69 ">Experience Cloud users who use the Warranty Claim prebuilt app</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d88825e72 ">
              <ul>
                <li>Warranty Management for Experience Cloud</li>

                <li>Omnistudio for Experience Cloud Users</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Object Permissions

Give users access to these objects to use the Warranty Claim prebuilt app. These object permissions aren’t included in the permission sets. For detailed information on giving access to users, see [Set Your Internal Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&type=5&language=en_US).

 
| Object | Access |
| --- | --- |
| Omni Data Transformation | Read |
| Omni Data Transformation Item | Read |
| Omni Electronic Signature Template | Read |
| Omni Process | Read |
| Omni Process Compilation | Read |
| Omni Process Element | Read |
| Omni Process Transient Data | Read |
| Omni UI Card | Read |
| Omniscript Saved Sessions | Read, Create, Edit |
| Product | Read |

## System Permissions

Give users access to these system permissions required to access the components in the Warranty Claim prebuilt app. These system permissions aren’t included in the permission sets.

- Enable consumers and partners to execute Omniscripts, Data Mappers, Cards through a Community or off platform.
- Grant users access to Industries Interaction Calculation features.
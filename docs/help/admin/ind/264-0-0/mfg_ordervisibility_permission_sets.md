---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efd5034cb1a20e6d10825042fd67e632a6e8c323370ac650e733385256a04568
title: Permissions for Order Visibility Prebuilt App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_ordervisibility_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da6e9a81de3ed66dbd58c341a91ca5c74783dbd3b834f96aa7dc7c7ab7ef0ecb
description: Assign the appropriate permission sets to give users access to the objects and components of the Order Visibility prebuilt app. You must also assign users some additional object and system permissions that aren’t included in the permission sets. You can specify these object and system permissions in users’ profiles. Or, you can clone the standard permission sets, specify the appropriate permissions, and assign the cloned permission sets to users.
products:
  - Manufacturing
release: "264"
---
# Permissions for Order Visibility Prebuilt App

Assign the appropriate permission sets to give users access to the objects and components of the Order Visibility prebuilt app. You must also assign users some additional object and system permissions that aren’t included in the permission sets. You can specify these object and system permissions in users’ profiles. Or, you can clone the standard permission sets, specify the appropriate permissions, and assign the cloned permission sets to users.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31188e69">Persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31188e72">Permission Sets Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d31188e69 ">Internal users who configure the Order Visibility prebuilt app</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d31188e72 ">
              <ul>
                <li>Order Visibility Users (available with the Order Visibility unmanaged package)</li>

                <li>OmniStudio Admin</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d31188e69 ">Internal users who use the Order Visibility prebuilt app</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d31188e72 ">
              <ul>
                <li>Order Visibility Users</li>

                <li>OmniStudio User</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d31188e69 ">Experience Cloud users who use the Order Visibility prebuilt app</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d31188e72 ">
              <ul>
                <li>Order Visibility for Experience Cloud User (available with the Order Visibility
                  unmanaged package)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Object Permissions

Give users access to these objects to use the Order Visibility prebuilt app. These object permissions aren’t included in the permission sets.

 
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
| OmniScript Saved Sessions | Read, Create, Edit |
| Product | Read |
| Cases | Read, Create |
| Orders | Read |
| PriceBook | Read |

## System Permissions

Give users access to these system permissions required to access the components in the Order Visibility prebuilt app. These system permissions aren’t included in the permission sets.

- Enables consumers and partners to execute OmniScripts, DRs, Cards through a Community or off platform.
- Grant users access to Industries Interaction Calculation features.
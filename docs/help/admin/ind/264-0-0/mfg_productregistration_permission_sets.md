---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9ccf0bb29c9226a96e0e76d474001b0f916456861d7ea094f55e78583242695
title: Permissions for Product Registration Prebuilt App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_productregistration_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_productregistration_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b16dda7e12023d53f8c3365c5eb1985a85001849fbb63b220db609760b402f05
description: Assign the appropriate permission sets to give users access to the objects and components of the Product Registration prebuilt app. You must also assign users some additional object and system permissions that aren’t included in the permission sets. You can specify these object and system permissions in users’ profiles. Or, you can clone the standard permission sets, specify the appropriate permissions, and assign the cloned permission sets to users.
products:
  - Manufacturing
release: "264"
---
# Permissions for Product Registration Prebuilt App

Assign the appropriate permission sets to give users access to the objects and components of the Product Registration prebuilt app. You must also assign users some additional object and system permissions that aren’t included in the permission sets. You can specify these object and system permissions in users’ profiles. Or, you can clone the standard permission sets, specify the appropriate permissions, and assign the cloned permission sets to users.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35326e69">Persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35326e72">Permission Sets Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d35326e69 ">Internal users who configure the Product Registration prebuilt app</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d35326e72 ">
              <ul>
                <li>Warranty Lifecycle Management Psl</li>

                <li>OmniStudio Admin</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d35326e69 ">Internal users who use the Product Registration prebuilt app</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d35326e72 ">
              <ul>
                <li>Warranty Lifecycle Management Psl</li>

                <li>OmniStudio User</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d35326e69 ">Experience Cloud users who use the Product Registration prebuilt app</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d35326e72 ">
              <ul>
                <li>Warranty Management for Experience Cloud</li>

                <li>OmniStudio for Experience Cloud Users (available with the Product Registration
                  unmanaged package)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Object Permissions

Give users access to these objects to use the Product Registration prebuilt app. These object permissions aren’t included in the permission sets.

 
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

## System Permissions

Give users access to these system permissions required to access the components in the Product Registration prebuilt app. These system permissions aren’t included in the permission sets.

- Enables consumers and partners to execute OmniScripts, DRs, Cards through a Community or off platform.
- Grant users access to Industries Interaction Calculation features.

#### See Also

- [Assign Permission Sets for Warranty Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_permission_sets.htm&type=5&language=en_US)
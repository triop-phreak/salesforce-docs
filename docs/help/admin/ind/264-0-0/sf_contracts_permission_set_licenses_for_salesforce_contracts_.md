---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ea62dd2fdb3d41e4cdd71a8d1b97ff77f8db4b22e6796af1d9601b770ba90ae
title: Personas and Permission Set Licenses for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_permission_set_licenses_for_salesforce_contracts_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_set_licenses_for_salesforce_contracts_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb11da15394209a940f88313b35c727a58235a6fb4417c09b2420c8b268eba53
description: Permission set licenses give users incremental access to features that aren't included in their user licenses. Users can be assigned any number of permission set licenses. Personas define what different types of users can do in Salesforce Contracts. Each persona is mapped to specific responsibilities and permission sets that determine the level of access a user has.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Personas and Permission Set Licenses for Salesforce Contracts

Permission set licenses give users incremental access to features that aren't included in their user licenses. Users can be assigned any number of permission set licenses. Personas define what different types of users can do in Salesforce Contracts. Each persona is mapped to specific responsibilities and permission sets that determine the level of access a user has.

There are a number of permission set licenses available for Salesforce Contracts, Omnistudio, and Document Generation users. You need a combination of licenses:

- Omnistudio licenses (Omnistudio or Omnistudio User) to use Document Generation application with Data Mappers.
- DocGen licenses (DocGen Designer, DocGen User, DocGen Runtime for Community Users) to generate to generate contracts documents.

## Platform Licenses

 
| Platform License | Description |
| --- | --- |
| ContractManagement | Enables Salesforce Contracts features in the org. |
| DocGen | Enables Document Generation features in the org. |

## Create Users and Profiles

To begin, create users for Salesforce Contracts. Then assign users the appropriate permission sets. To help you plan, refer to the personas table. When you create a user, you must also assign a profile. Profiles define default settings for users. Some organizations create their own profiles, while others choose to use profiles included with Salesforce. Remember, users can have only one profile, but can have many permission sets assigned to them.

Before you being creating users and profiles, and assigning them, we recommend checking out these resources.

- [View and Manage Users](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm&type=5&language=en_US)
- [Create or Clone Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&type=5&language=en_US)
- [View and Manage Your Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_view.htm&type=5&language=en_US)

## Salesforce Contracts Licenses

Use this table to understand the available personas and choose the right permission sets for your users.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:15%">
          <col style="width:15%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:30%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20578e133">Persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20578e136">AddOn License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20578e139">Permission Set License </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20578e142">Included Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20578e145">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e133 ">
              <ul>
                <li>CLM Admin User</li>

                <li>CLM User</li>

              </ul>
            </td>

            <td data-label="AddOn License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e136 ">ContractManagementAddOn</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e139 ">Contract Lifecycle Management User</td>

            <td data-label="Included Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e142 ">
              <ul>
                <li>CLM Admin User</li>

                <li>CLM Runtime User</li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e145 ">
              <ul>
                <li>Allows admin users to monitor, maintain, configure, and manage contract
                  lifecycles.</li>

                <li>Allow users to generate contract documents and execute contract
                  lifecycles.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e133 ">
              <ul>
                <li>Clause Designer User</li>

                <li>Clause User</li>

              </ul>
            </td>

            <td data-label="AddOn License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e136 ">ContractManagementAddOn</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e139 ">Clause Management User</td>

            <td data-label="Included Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e142 ">
              <ul>
                <li>Clause Designer User</li>

                <li>Clause User</li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e145 ">
              <ul>
                <li>Allows clause designers to create and manage clauses.</li>

                <li>
                  <p>Allows users to use clauses within documents.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e133 ">
              <ul>
                <li>Microsoft 365 Word Designer</li>

                <li>
                  <p>Microsoft 365 Word User</p>
                </li>

              </ul>
            </td>

            <td data-label="AddOn License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e136 ">ContractManagementAddOn</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e139 ">Microsoft Word 365</td>

            <td data-label="Included Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e142 ">
              <ul>
                <li>Microsoft 365 Word Designer</li>

                <li>
                  <p>Microsoft 365 Word User</p>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e145 ">
              <ul>
                <li>Allows admin users to configure and modify Microsoft 365 Word integration
                  settings.</li>

                <li>
                  <p>Allows users to insert Salesforce data such as clauses into documents and
                    templates.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e133 ">
              <ul>
                <li>Obligation Manager</li>

                <li>
                  <p>Obligation Assignee</p>
                </li>

                <li>
                  <p>Obligation User</p>
                </li>

              </ul>
            </td>

            <td data-label="AddOn License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e136 ">ContractManagementAddOn</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e139 ">Obligation Management User</td>

            <td data-label="Included Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e142 ">
              <ul>
                <li>Obligation Manager</li>

                <li>
                  <p>Obligation Assignee</p>
                </li>

                <li>
                  <p>Obligation User</p>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e145 ">
              <ul>
                <li>Allows obligation managers to create and define obligations in a parent
                  object. For example, in the Contract object, extract and define obligations, and
                  assign obligations to an assignee.</li>

                <li>
                  <p>Allows the obligation assignees to manage obligations within a parent object.
                    For example, in the Contract object, monitor tasks and compliance status.</p>
                </li>

                <li>
                  <p>Allows users to only view obligations.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e133 ">CLM Digital Experience Partner User</td>

            <td data-label="AddOn License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e136 ">ContractManagementPCAddOn</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e139 ">Contract Lifecycle Management for Digital Experience Partner User</td>

            <td data-label="Included Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e142 ">CLM Digital Experience Partner User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e145 ">
              <p>Allows users to generate contract documents and manage contract lifecycles in
                Digital Experience Partner sites.</p>
              <p style="margin-bottom:0;">For new customers, starting in Winter ’26,
                Partner Community users get Contract Management access as part of the base
                license. No separate community add-on SKU is required. </p>
              <p style="margin-bottom:0;">For existing customers,
                orgs that already provisioned this add-on retain full access, and Partner Community
                users continue to generate and manage contract documents. In industry clouds where
                the add-on is bundled, it remains available. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e133 ">Clause Digital Experience User</td>

            <td data-label="AddOn License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e136 ">ContractManagementPCAddOn</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e139 ">Clause Management Digital Experience User</td>

            <td data-label="Included Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e142 ">Clause Digital Experience User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e145 ">Allows users to use clauses in Digital Experience sites.</td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e133 ">Microsoft 365 Word Digital Experience User</td>

            <td data-label="AddOn License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e136 ">ContractManagementPCAddOn</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e139 ">Microsoft 365 Word Digital Experience User</td>

            <td data-label="Included Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e142 ">Microsoft 365 Word Digital Experience User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e145 ">Allows Digital Experience users to insert Salesforce data such as clauses into
              documents and templates in Digital Experience sites.</td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e133 ">
              <ul>
                <li>Obligation Digital Experience Manager</li>

                <li>
                  <p>Obligation Digital Experience Assignee</p>
                </li>

                <li>
                  <p>Obligation Digital Experience User</p>
                </li>

              </ul>
            </td>

            <td data-label="AddOn License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e136 ">ContractManagementPCAddOn</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e139 ">Obligation Management Digital Experience User</td>

            <td data-label="Included Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e142 ">
              <ul>
                <li>Obligation Digital Experience Manager</li>

                <li>
                  <p>Obligation Digital Experience Assignee</p>
                </li>

                <li>
                  <p>Obligation Digital Experience User</p>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e145 ">
              <ul>
                <li>Allows obligation managers to create and define obligations in a parent object
                  on Digital Experience sites. For example, in the Contract object, extract and
                  define obligations, and assign obligations to an assignee.</li>

                <li>
                  <p>Allows the obligation assignees to manage obligations in a parent object on
                    Digital Experience sites. For example, in the Contract object, monitor tasks
                    and compliance status.</p>
                </li>

                <li>
                  <p>Allows users to only view obligations in a parent object on Digital
                    Experience sites. For example, Contract.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e133 ">Contract Management Customer Community Plus Digital Experience User</td>

            <td data-label="AddOn License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e136 ">ContractManagementCCPlusDEAddOn</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e139 ">Contract Management Customer Community Plus Digital Experience User</td>

            <td data-label="Included Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e142 ">Contract Management Customer Community Plus Digital Experience User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20578e145 ">
              <p>Allows Customer Community Plus users to view the latest generated contract
                documents in Digital Experience sites.</p>
              <p style="margin-bottom:0;">For new customers, starting in Winter ’26,
                Customer Community Plus users get Contract Management access as part of the base
                license. No separate community add-on SKU is required. </p>
              <p style="margin-bottom:0;">For existing customers,
                orgs that already provisioned this add-on retain full access, and Customer Community
                Plus users continue to view contract documents, and perform actions such as
                redlining and e-signature. In industry clouds where the add-on is bundled, it
                remains available.</p>
            </td>

          </tr>
        </tbody>
      </table>

## DocGen and Omnistudio Licenses

Salesforce Contracts is dependent on DocGen and Omnistudio licenses. These licenses aren’t bundled with Salesforce Contracts. See [Personas and Permission Set Licenses for Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_who_can_use_four.htm&type=5&language=en_US), and [Omnistudio Permission Sets](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses_std.htm&type=5&language=en_US).

## Additional Notes

Contract Management and DocGen access updates for Digital Experience users starting Winter ’26.

- Partner Community and Customer Community Plus base licenses now include Contract Management access. No separate community add-on SKUs are required for RCA and other non-industry SKUs.
- Existing Salesforce Contracts customers with Partner Community or Customer Community Plus Industry add-on SKUs retain full entitlements.
- Context Services support removes the hard dependency on Omnistudio for document generation. An Omnistudio license can still be used if already provisioned.
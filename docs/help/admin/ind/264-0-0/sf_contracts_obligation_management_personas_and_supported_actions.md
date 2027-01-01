---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cddedfd921f39fb47ccd84c8e43f7a4bbe887ea0b6cdcc8f09d974c60223f436
title: Obligation Management Personas and Supported Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_obligation_management_personas_and_supported_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_obligation_management_personas_and_supported_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 136e13f77be25123ea0d662b50ffdd0e011d5842d1649ebd6ca219f62d034a45
description: Obligation personas that support obligation management are obligation manager, obligation assignee, obligation user, digital experience manager, digital experience assignee and digital experience user.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Obligation Management Personas and Supported Actions

Obligation personas that support obligation management are obligation manager, obligation assignee, obligation user, digital experience manager, digital experience assignee and digital experience user.

Obligation personas that support obligation management, their CRUD access levels, and the supported actions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16075e41">Persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16075e44">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d16075e41 ">Obligation Manager</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d16075e44 ">
              <ul>
                <li>
                  <p>Create, Read, Update, Delete</p>
                </li>

                <li>
                  <p>Clone</p>
                </li>

                <li>
                  <p>Add tasks</p>
                </li>

                <li>
                  <p>Filter obligations by state and party</p>
                </li>

                <li>
                  <p>Assign and change owners</p>
                </li>

                <li>
                  <p>Monitor obligation status for contracts</p>
                </li>

                <li>
                  <p>Review contracts with obligations post contract activation. Only the obligation manager who's assigned to the obligation can change the obligation owner.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d16075e41 ">Obligation Assignee (Owner)</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d16075e44 ">
              <ul>
                <li>
                  <p>Read</p>
                </li>

                <li>
                  <p>Monitor assigned tasks</p>
                </li>

                <li>
                  <p>Update the status and status change reason fields in an obligation</p>
                </li>

                <li>
                  <p>Filter obligations by state and party</p>
                </li>

                <li>
                  <p>Add tasks</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d16075e41 ">Obligation User</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d16075e44 ">
              <ul>
                <li>
                  <p>Read</p>
                </li>

                <li>
                  <p>Filter obligations by state and party</p>
                </li>

                <li>
                  <p>Add tasks</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d16075e41 ">Obligation Digital Experience Manager</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d16075e44 ">
              <ul>
                <li>
                  <p>Create, Read, Update, Delete</p>
                </li>

                <li>
                  <p>Clone</p>
                </li>

                <li>
                  <p>Add tasks</p>
                </li>

                <li>
                  <p>Filter obligations by state and party</p>
                </li>

                <li>
                  <p>Assign and change owners</p>
                </li>

                <li>
                  <p>Monitor obligation status for contracts</p>
                </li>

                <li>
                  <p>Review contracts with obligations post contract activation. Only the obligation manager who's assigned to the obligation can change the obligation owner.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d16075e41 ">Obligation Digital Experience Assignee</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d16075e44 ">
              <ul>
                <li>
                  <p>Read</p>
                </li>

                <li>
                  <p>Monitor assigned tasks</p>
                </li>

                <li>
                  <p>Update the status and status change reason fields in an obligation</p>
                </li>

                <li>
                  <p>Filter obligations by state and party</p>
                </li>

                <li>
                  <p>Add tasks</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d16075e41 ">Obligation Digital Experience User</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d16075e44 ">
              <ul>
                <li>
                  <p>Read</p>
                </li>

                <li>
                  <p>Filter obligations by state and party</p>
                </li>

                <li>
                  <p>Add tasks</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## See Also

[Obligation Actions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_obligation_actions.htm&release=264.0.0&type=5 "The permissible actions for an obligation depend on the persona. You can use the obligation actions on the Obligations tab on a contract record page.")
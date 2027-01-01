---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50c080141444700b2be05484c893b9ffbea02235ed1d31c296f6033a998c7097
title: Sales Configuration Template Access and Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_sales_configuration_template_access_and_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_sales_configuration_template_access_and_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 954af4bd3274e4ef9374d53c7ddbdb57137fc1c4823ee9eefb7baf3df77fc7fe
description: Sales Configuration Templates use a permission-set-based security model to control who can create, manage, apply, and delete templates. Three pre-defined permission sets map to distinct user personas, each with a specific level of access enforced at both the record and API levels. Trigger-based guards protect template deletion and that require all deletions to go through the official delete API.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Sales Configuration Template Access and Security

Sales Configuration Templates use a permission-set-based security model to control who can create, manage, apply, and delete templates. Three pre-defined permission sets map to distinct user personas, each with a specific level of access enforced at both the record and API levels. Trigger-based guards protect template deletion and that require all deletions to go through the official delete API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions for CME managed package</td></tr></tbody></table>

## Permission Sets and Personas

Three permission sets ship with Sales Config Templates. Assign the appropriate permission set to each user based on their role.

 
| Permission set | Typical Users |
| --- | --- |
| `Template_Administrator` | System Admins, Deal Desk Admins, Template Configuration Managers |
| `Template_Golden_User` | Senior sales reps, Deal Desk Users, Power Users |
| `Template_Standard_User` | Sales reps, Account Executives, Inside Sales Users |

## What Each Permission Set Provides

Template\_Administrator

The admin permission set provides full control over all template records in the org.

- Full CRUD on all template records
- View All Records and Modify All Records enabled
- Access to all template Apex action classes at runtime

Template\_Golden\_User

The Golden User permission set is intended for power users who manage their own and shared templates, including drafts.

- CRUD on own and shared records only
- No View All or Modify All access
- Access to all template Apex action classes at runtime

**Template\_Standard\_User**

The Standard User permission set provides read-only access limited to approved templates.

- No Create, Edit, or Delete access
- No access to draft templates

## Apex Class Access Checks

Enforce Access to template operations at runtime through Apex action class checks. The following table shows which classes each permission set can invoke.

   
| Apex Action Class | Template\_Administrator | Template\_Golden\_User | Template\_Standard\_User |
| --- | --- | --- | --- |
| `CpqSalesConfigTemplateGetAction` | Allowed | Allowed | Allowed |
| `CpqSalesConfigTemplateSearchAction` | Allowed | Allowed | Allowed |
| `CpqSalesConfigTemplateApplyAction` | Allowed | Allowed | Allowed |
| `CpqSalesConfigTemplateSaveAction` | Allowed | Allowed | Denied |
| `CpqSalesConfigTemplateDeleteAction` | Allowed | Allowed | Denied |

## Template Deletion Protection

Template orders and quotes can’t be deleted directly and must be deleted that use the template APIs.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

All template deletions must go through `CpqSalesConfigTemplateDeleteAction`. Direct record deletion outside this API is blocked regardless of the user's permission level. Users who must delete templates must have the `Template_Administrator` or `Template_Golden_User` permission set assigned and must invoke the deleted operation through the official API.

## Object-Level Permissions

The following table defines the object-level permissions for each permission set across all template objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.988505747126435%">
          <col style="width:22.988505747126435%">
          <col style="width:8.045977011494251%">
          <col style="width:8.045977011494251%">
          <col style="width:8.045977011494251%">
          <col style="width:8.045977011494251%">
          <col style="width:10.344827586206895%">
          <col style="width:11.494252873563218%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273996e360">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273996e363">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273996e366">Create</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273996e369">Read</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273996e372">Edit</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273996e376">Delete</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273996e379">View All</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273996e382">Modify All</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d273996e360 "><code>SalesConfigTemplate__c</code></td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e363 ">Template Standard User</td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e366 ">false</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e369 ">true</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e372 ">false</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e376 ">false</td>

            <td data-label="View All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e379 ">false</td>

            <td data-label="Modify All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e382 ">false</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e363 ">Template Golden User</td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e366 ">true</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e369 ">true</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e372 ">true</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e376 ">true</td>

            <td data-label="View All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e379 ">false</td>

            <td data-label="Modify All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e382 ">false</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e363 ">Template Administrator</td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e366 ">true</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e369 ">true</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e372 ">true</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e376 ">true</td>

            <td data-label="View All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e379 ">true</td>

            <td data-label="Modify All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e382 ">true</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d273996e360 "><code>SalesConfigTemplateTag__c</code></td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e363 ">Template Standard User</td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e366 ">false</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e369 ">true</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e372 ">false</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e376 ">false</td>

            <td data-label="View All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e379 ">false</td>

            <td data-label="Modify All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e382 ">false</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e363 ">Template Golden User</td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e366 ">true</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e369 ">true</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e372 ">true</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e376 ">true</td>

            <td data-label="View All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e379 ">false</td>

            <td data-label="Modify All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e382 ">false</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e363 ">Template Administrator</td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e366 ">true</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e369 ">true</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e372 ">true</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e376 ">true</td>

            <td data-label="View All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e379 ">true</td>

            <td data-label="Modify All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e382 ">true</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d273996e360 "><code>SalesConfigTemplateTagLink__c</code></td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e363 ">Template Standard User</td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e366 ">false</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e369 ">true</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e372 ">false</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e376 ">false</td>

            <td data-label="View All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e379 ">false</td>

            <td data-label="Modify All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e382 ">false</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e363 ">Template Golden User</td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e366 ">true</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e369 ">true</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e372 ">true</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e376 ">true</td>

            <td data-label="View All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e379 ">false</td>

            <td data-label="Modify All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e382 ">false</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e363 ">Template Administrator</td>

            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e366 ">true</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e369 ">true</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e372 ">true</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e376 ">true</td>

            <td data-label="View All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e379 ">true</td>

            <td data-label="Modify All" class="slds-cell-wrap" style="vertical-align:top;" headers="d273996e382 ">true</td>

          </tr>
        </tbody>
      </table>

## Considerations

These security configurations aren’t enforced by the product out of the box and need to set by org admin based on your access requirements.

Org-Wide Defaults (OWD)

Recommend to set the OWD for `vlocity_cmt__SalesConfigTemplate__c` to Private as the most restrictive starting point, then use sharing rules to open access incrementally.

Sharing Rules

Criteria-based sharing rules that use the `Status__c` field can be used to control which user groups see approved versus draft templates.

Public groups

Public groups mapped to each persona simplify sharing rule management and make it easy to add or remove users without modifying rules individually.
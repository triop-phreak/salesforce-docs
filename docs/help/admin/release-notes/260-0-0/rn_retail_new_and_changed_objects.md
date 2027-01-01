---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c98b9329c63900259faf6b36122279514d3f47e2b0c7958aa22206f6b4726cd
title: New and Changed Objects for Retail Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_retail_new_and_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_new_and_changed_objects.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfe3b28c67d6214ba6aab782148aa7a566c7f510155303006c9b5bd48d3d0fbf
description: Do more with the new and changed Retail Execution objects.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Objects for Retail Execution

Do more with the new and changed Retail Execution objects.

## New Objects

These objects are reserved for future use.

 
| Object | Purpose |
| --- | --- |
| TimeSheet | This object is reserved for future use. |
| TimeSheetEntry | This object is reserved for future use. |

## Page Layout Changes

If you’re upgrading to the Consumer Goods Cloud Spring ’26 managed package, manually make these page layout changes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151209e101">Existing Page Layout</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151209e104">Object </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151209e107">Related List</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151209e110">Change Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Existing Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d151209e101 ">Customer Layout</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d151209e104 ">Account</td>

            <td data-label="Related List" class="slds-cell-wrap" style="vertical-align:top;" headers="d151209e107 ">Listing Classifications</td>

            <td data-label="Change Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d151209e110 ">
              <p>In the Buttons section, deselect New from Standard Buttons. </p>
              <p style="margin-bottom:0;">Select the New
                button from the Custom Buttons.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Custom Setting Changes

If you're upgrading to the Consumer Goods Cloud Spring ’26 managed package, upload the System\_Setting\_-\_NEW\_260.csv static resource file to get the new custom system setting. See [Salesforce Help: Additional Steps to Upgrade Managed Packages to Spring ’26](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_static_resources_upgrade_260.htm&language=en_US) .

 
| New Custom Setting | Usage |
| --- | --- |
| Account\_Visit\_History\_Visit\_Types | Specifies the types of visits to retrieve from the Get Retail Execution Visits By Account Agentforce action. |

## Static Resource File Changes

For changes to static resources, see [Salesforce Help: Additional Steps to Upgrade Managed Packages to Spring ’26](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_static_resources_upgrade_260.htm&language=en_US) .

#### See Also

- [Salesforce Developer Guide: Retail Execution](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/cg_retail_execution_wrapper.htm)
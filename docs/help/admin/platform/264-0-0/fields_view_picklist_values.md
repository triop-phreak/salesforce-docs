---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98c70954979534739e74955648810e105be0cf54f6a7f78cab6d383219e6f6d5
title: View Active and Inactive Picklist Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_view_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_view_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef0706a7bd6d448ba5dba2076739862b007d952a811fc011ed1967aa435922b3
description: You can view the number of active and inactive picklist values and the maximum number allowed from the picklist field detail page.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# View Active and Inactive Picklist Values

You can view the number of active and inactive picklist values and the maximum number allowed from the picklist field detail page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123352e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123352e60 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123352e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the picklist.
    - For a picklist on an object, go to the fields section of the object.
    - For a global picklist, from **Setup**, in the Quick Find box, enter picklist, and then select **Picklist Value Sets**.
2. To go to the picklist’s detail page, click the picklist name.

The Picklist Values Used section shows the active and inactive number of picklist values and the maximum number allowed.

Keep these picklist value limits in mind.

- Restricted picklists have a combined active and inactive limit of 1,000.
- Bound unrestricted picklists have a limit of 1,000 active picklist values and a limit of 4,000 inactive picklist values.
- Global picklist value sets have a combined active and inactive limit of 1,000.
- Existing unbound picklists have no limit. By default, all newly created picklists are bound to the 4,000 inactive limit.

#### See Also

- [Deactivate, Reactivate, or Remove a Single Picklist Value](https://help.salesforce.com/s/articleView?id=platform.fields_deactivate_reactivate_values.htm&release=264.0.0&type=5 "Deactivate, reactivate, or remove a value from a restricted or unrestricted custom picklist. If it’s a global picklist value set, these actions simultaneously update all custom picklists that inherit its value set.")
- [Delete, Deactivate, Replace, or Activate Multiple Picklist Values](https://help.salesforce.com/s/articleView?id=platform.fields_picklist_bulk_manage_picklist_values.htm&release=264.0.0&type=5 "Save time by managing all your picklist values at once.")
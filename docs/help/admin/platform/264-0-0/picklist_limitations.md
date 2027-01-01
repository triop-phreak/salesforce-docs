---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66fa844d210c87d1745a0983c34989260002303354076b2d8d0681e53f5880ff
title: Picklist Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/picklist_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.picklist_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72a578538ab1912a449e7e18dcab5eb4adfde4c2ebc82e2087141d432ee3be1c
description: The maximum number of characters that you can have in a picklist depends on the type of picklist. Each picklist value includes a line break and a return character that aren’t visible but that count in the character limit.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Picklist Limitations

The maximum number of characters that you can have in a picklist depends on the type of picklist. Each picklist value includes a line break and a return character that aren’t visible but that count in the character limit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: all editions</p>
            <p style="margin-bottom:0;">Standard Picklists aren’t available in
              <strong>Database.com</strong>
            </p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31699e63">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31699e63 ">To change picklists:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31699e63 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

When you select picklist values for a list view filter, the combined size of the selected picklist values must be fewer than 240 characters.

Other limits apply to standard and custom picklists.

## Other Limits for Standard Picklists

For standard picklists, each value can have up to 255 characters, not including line breaks and returns. This limit applies to single-select and multi-select picklists.

 
| Picklist Field | Maximum Number of Values |
| --- | --- |
| Lead Status | 100 |
| Task Status | 100 |
| Task Priority | 50 |
| Case Status | 100 |
| Case Priority | 50 |
| Opportunity Stage | 100 |

## Limits for Custom Picklists

Inactive and active picklist value limits:

- Restricted picklists have a combined active and inactive limit of 1,000 values.
- Unrestricted picklists have a limit of 1,000 active values, and bound unrestricted picklists have a limit of 4,000 inactive values.
- All newly created unrestricted picklists are bound to the 4,000 inactive value limit by default.

Custom single-select picklist limits:

- Up to 1,000 values.
- Up to 255 characters per value.

Custom multi-select picklist limits:

- Up to 500 values.
- Up to 255 characters per value.
- Users can select up to 100 values at a time on a record.

Global picklist value set limits:

- Global picklist value sets have a combined active and inactive value limit of 1,000.
- You can have up to 500 picklist global value sets in an org.
- There’s no limit on the number of custom picklists that use global picklist value sets.
- If you apply a global picklist value set to more than 13 different objects, you can deactivate values from the picklist value set, but you can’t replace any picklist values or delete values from the set.

## Functional Limitations for Custom Picklists

- You can make a custom single-select picklist field into a restricted picklist only if the picklist has fewer than 1,000 values (or entries). You can make a custom multi-select picklist field into a restricted picklist only if the picklist has fewer than 500 values (or entries). A restricted picklist’s values are limited to only those values defined by a Salesforce admin, which prevents users from loading redundant or erroneous values through the API.
- Global picklist value sets are always restricted picklists, which preserves data integrity. Global value sets are shared across objects. Reuse the value set for any custom picklist field.
- For custom picklist fields that use a global picklist value set, you can change from a single-select to multi-select picklist and vice versa. But you can’t change the picklist to a different field type, such as checkbox, currency, or text.
- You can’t undo a custom picklist field’s association with a global value set. To use a different global value set or different individual values in a picklist, delete the custom picklist field and replace it with a new picklist.

## Functional Limitations for Multi-Select Custom Picklists

Multi-select picklists have implications when you work with that picklist data in other areas of Salesforce. If possible, use dependent picklists or another field type.

- Data—Data is stored in the object as a semicolon-separated list of values. For example, if you have a Regions multi-select picklist, the selected values appear like this in the UI: Midwest;Southwest;Northwest;West. The way the values are stored can pose challenges when you want to update data via the API or import data. For example, let’s say some distributors now handle the Northeast region, and you want to update those distributors via data import. If the data that you import only includes the Northeast region, then that’s the only region that’s updated in the records. Instead, your import data must include the regions that the distributor currently supports in addition to the new region.
    
    When you use the UI to add a multi-select picklist value, it validates that the value doesn't exist. When you use the API to add a multi-select picklist value, the system doesn't perform this validation. Therefore, the same picklist value can be stored multiple times in a multi-select picklist if that value is added from both the UI and from the API. If you add picklist values via the API, be sure to add logic to check for duplicate values in the picklist.
- Automation and Integration—To use multi-select picklist values in an Apex trigger, you must write code to parse the semicolon-delimited string. In a flow, you can’t update a multi-select picklist by using the field update element. However, you can use a multi-select picklist as part of a flow, but similar to Apex triggers, you must parse the values from the semicolon-delimited string of values.
- Formulas—Only certain formula fields support multi-select picklists, but workarounds are available. For example, to copy a multi-select picklist field value from one record to another, use the INCLUDES function. See [Tips for Working with Picklist and Multi-Select Picklist Values in Formulas](https://help.salesforce.com/s/articleView?id=platform.tips_for_using_picklist_formula_fields.htm&release=264.0.0&type=5 "Get tips on building formulas that reference values from picklist and multi-select picklists. Plus, find guidance on working with boolean checkbox fields and dealing with common errors.").
- Reports—When you include a multi-select picklist field in a report, the data appears as a semicolon-delimited string like it does in the UI. Using picklist values to group data in a report also has some limitations. For example, let’s say you want to group by region and list all the distributors in each region. If you group on the Region field, the groups would look something like:
    
    ```
    Midwest;Southwest;Northwest;West
    Northeast;Mid-Atlantic
    West
    ```
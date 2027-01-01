---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e4a5a4d3b7b7d55a3d96f8722c98981b10420863e60f5c4dfeebf6a73dc8a74
title: Find Where a Field Is Used
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_references.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_references.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d369fe03092c529b480ee34133f5ab49c4dc8726978cd12e4f5077ee1ab77500
description: Find out where a custom field is referenced, such as in a formula or Apex class, with a click of the Where is this used? button. You can see where a field is used and where changes to the field appear before you edit it.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Find Where a Field Is Used

Find out where a custom field is referenced, such as in a formula or Apex class, with a click of the **Where is this used?** button. You can see where a field is used and where changes to the field appear before you edit it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d155907e73">User
            Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155907e73 ">To view references:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155907e73 ">View Setup</td>

        </tr>
      </tbody>
    </table>

On a custom field’s detail page, click **Where is this used?** to see the field reference details. To view the settings for the layout, formula, or other reference, click a reference label.

The list can include these references.

- Active validation rule
- Layout
- Formula field
- Visualforce page
- Apex class
- Apex trigger
- Email template (Salesforce Classic, text based)
- Field set
- Flow (query)
- Lightning component markup (attr)
- Process Builder (criteria)
- URL button (formula)
- Lightning page (Related List–Single and Dynamic Related List–Single components)
- Lookup filter (lookup and master detail)
- Report (column, filter)

## Considerations for Finding Fields

- References to reports on objects where there’s a foreign key relationship don’t appear. For example, if a custom object has a lookup relationship to Account or any standard object, and the custom fields of Account are added to a report of type CustomObject with Account, then the report isn’t listed for the custom fields on Account.
- Reference labels link to more information only if there‘s a known settings page for the reference. For example, a report name links to the report settings. But a criteria formula created within a flow doesn’t link to the flow settings.
- Within a subscriber org, references in a managed package aren’t included in the list of results. For example, a number field is referenced in a formula. If you add the field to a package and then install the package in a subscriber org, the subscriber org’s field reference detail page doesn’t show that this number field is referenced in a formula field. But new references that are created after installing the managed package in the subscriber org do appear. For example, after you install the managed package and you add the number field to another formula in the subscriber org, the new reference appears.
- Only the IDs of reports that are accessible to the user initiating the query are returned. For example, if an admin creates a report and saves the report in a private folder, then the report isn’t listed in the reference detail page for a standard user.
- Joined reports aren’t supported and aren’t displayed in the reference detail page.
- The list of field references is limited to the first 2,000 entries and sorted alphabetically by reference type.

#### See Also

- [Manage Custom Fields for a Specific Object](https://help.salesforce.com/s/articleView?id=platform.viewing_fields.htm&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15a0dfc836571212dab0323f54b970b089aa5c40ce26bc16726a59d7c919cd99
title: Considerations for Inline Editing in a List View in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_customviews_lv_lex_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_customviews_lv_lex_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5928854a06d090edd23e50136151e23b0dcd7cd9dbaedf55141e85c6722cbed
description: Consider these points when editing fields on records directly from a list view in Lightning Experience. These considerations also apply when editing records in a multiline layout in Lightning Experience.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Considerations for Inline Editing in a List View in Lightning Experience

Consider these points when editing fields on records directly from a list view in Lightning Experience. These considerations also apply when editing records in a multiline layout in Lightning Experience.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions</td></tr></tbody></table>

## General

Not all fields on records in a list view or multiline layout view can be inline edited. To find out whether a field supports inline editing, hover over it and look for the pencil ![Pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/resources-global/_corporate/images/pencil.png). Non-editable cells have a lock ![Lock icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/lock_120.png). When making inline edits in a list view, required fields can’t be left blank.

- By default, list views and multiline views that contain more than one record type aren’t inline editable. To inline edit across multiple record types, select **Make inline edits in list views with multiple record types** in User Interface Settings. Otherwise, filter your list view to contain only one record type. The exception is Pipeline Inspection, which supports inline editing across multiple record types by default.
- Inline edit doesn’t apply to components in the small region.
- You can inline edit in Recently Viewed or Team list views that are predefined to contain only one record type. You can also edit tasks on the tasks object home page even though they’re not in a list view.
- You can’t inline edit in split view.
- If Enable Automated Account Fields in Account Settings is enabled, you can’t inline edit Account Name.
- Your changes show in the list view as soon as you finish an inline edit. However, so that you can review your changes and fix errors if needed, any filters applied to the list view don’t apply automatically to your inline edit. To apply the filter criteria to the updated record, refresh the page.
- In list views rendered with Lightning Web Components (LWC), a number field can store more decimal places than it’s configured to show. For example, if you enter 90.678 in a number field that accepts two decimal places, the list view displays 90.68, but the full value of 90.678 is saved in the database. If you inline edit the same field later, you see the saved original input of 90.678. In list views rendered with Aura, if you enter 90.678 in a number field that accepts two decimal places, the value is saved and displayed as 90.68.
- In orgs that use the Thai locale, the list view displays a date format with the Gregorian year. However, the date picker uses the Buddhist Era year. For example, when the list view shows 31/10/24 in Gregorian year format, the date picker that appears during inline edit shows 31/10/2567 in Buddhist Era format.
- Disabling the Mass Edits from Lists user permission prevents a user from mass editing list views only in Salesforce Classic. If all other configurations and permissions allow it, then the user can still mass edit list views in Lightning Experience.

## Fields and Field Types Not Inline Editable

These fields and field types aren’t inline editable.

- Built-in fields like Record ID or Created Date (never editable from the user interface)
- Compound fields including Name, address fields, and geolocation fields. To inline edit names, use the First Name and Last Name fields.
- Controlling or dependent picklists. If you have access to the controlling picklist field but not the dependent picklist field, the controlling field is inline editable.
- Custom date/time fields
- Encrypted text fields on some objects. Encrypted text fields are editable only when the object’s list views render with Lightning Web Components (LWC).
- For orgs with person accounts enabled, if your list view is filtered by the Person Account record type, the Account Name field isn’t inline editable. If your list view is filtered by the Business Account record type, Account Name is inline editable. By default, if your list view includes multiple record types, no fields are inline editable. Selecting **Make inline edits in list views with multiple record types** in User Interface Settings lifts this restriction, but your list view must still be filtered to include only Person Account records or to exclude Person Account records for inline editing to work.
- Formula fields
- Standard fields of type date/time, auto number, rollup summary, record type, master-detail, rich text, checkbox, or hierarchy
- By default, fields that aren’t on the page layout—including fields added to a Dynamic Forms-based Lightning page—aren’t inline editable. To make these fields inline editable regardless of page layout, select **Remove list view inline edit dependencies on page layout** in User Interface Settings.

## Fields on Objects Not Inline Editable

The fields aren’t inline editable on these objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.525198938992045%">
          <col style="width:73.47480106100795%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23627e181">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23627e184">Fields Not Inline Editable</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d23627e181 ">Campaign</td>

            <td data-label="Fields Not Inline Editable" class="slds-cell-wrap" style="vertical-align:top;" headers="d23627e184 ">Parent Campaign</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d23627e181 ">Document</td>

            <td data-label="Fields Not Inline Editable" class="slds-cell-wrap" style="vertical-align:top;" headers="d23627e184 ">All Fields</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d23627e181 ">Event</td>

            <td data-label="Fields Not Inline Editable" class="slds-cell-wrap" style="vertical-align:top;" headers="d23627e184 ">All Fields</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d23627e181 ">Opportunity</td>

            <td data-label="Fields Not Inline Editable" class="slds-cell-wrap" style="vertical-align:top;" headers="d23627e184 ">
              <ul>
                <li>
                  <ul>
                    <li>Amount</li>

                    <li>Expected Revenue</li>

                    <li>Forecast Category</li>

                    <li>Probability</li>

                    <li>Quantity</li>

                  </ul>

                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d23627e181 ">Price Book</td>

            <td data-label="Fields Not Inline Editable" class="slds-cell-wrap" style="vertical-align:top;" headers="d23627e184 ">
              <ul>
                <li>Active Field</li>

                <li>Description</li>

                <li>Price Book Name</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d23627e181 ">Task</td>

            <td data-label="Fields Not Inline Editable" class="slds-cell-wrap" style="vertical-align:top;" headers="d23627e184 ">
              <ul>
                <li>Name</li>

                <li>Private</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>
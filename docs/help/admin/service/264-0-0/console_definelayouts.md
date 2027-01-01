---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee67c2798d853987b1789c36d18b55b6f9c1c5170df13f84b54a204ad6119fc4
title: Define Mini Page Layouts for the Agent Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console_definelayouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console_definelayouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab9746f48fc169bbab908440a606b369413c944a5961d0662b30e871fd8ccfa9
description: You can define mini page layouts for the records that appear in the mini view of the Agent console, hover details, and event overlays. A mini page layout contains a subset of the items in an existing page layout. Mini page layouts inherit record type and profile associations, related lists, fields, and field access settings from their associated page layout. The visible fields and related lists of the mini page layout can be further customized, but the other items inherited from the associated page layout can’t be changed on the mini page layout itself.
products:
  - Service Cloud
release: "264"
---
# Define Mini Page Layouts for the Agent Console

You can define mini page layouts for the records that appear in the mini view of the Agent console, hover details, and event overlays. A mini page layout contains a subset of the items in an existing page layout. Mini page layouts inherit record type and profile associations, related lists, fields, and field access settings from their associated page layout. The visible fields and related lists of the mini page layout can be further customized, but the other items inherited from the associated page layout can’t be changed on the mini page layout itself.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37468e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37468e58 ">To set up the Agent console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37468e58 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The event mini page layout is used for the event detail and edit overlays, not the Console tab. Related lists on mini page layouts only display in the Console tab, not hover details.

1. From the object management settings for the object whose page layout you want to edit, go to Page Layouts.
2. Next to a page layout name, click **Edit**.
3. In the page layout header, click **Mini Page Layout**.
4. Select which fields and related lists are displayed for this type of record in the mini view. For each related list you select, choose which fields to display in that related list.
    
    - You can select all of the available fields and up to five related lists to display in the console; however, it’s recommended that you only select a few so that users do not have to scroll to find information.
    - Selected fields and related lists display in the console even when they don’t contain content.
    - Fields marked Always Displayed or Always on Layout on page layouts are automatically included on the mini page layout and can’t be removed unless they’re removed from the page layout.
    - Field properties on the page layout determine field properties on the mini page layout. For example, if a field is read-only on the page layout, that same field is read-only on the mini page layout. To change the field properties of fields on the mini page layout, you must change the field properties of fields on the page layout. The console respects field-level security in organizations where it’s available.
    - To add or remove fields, select a field name, and click **Add** or **Remove**. To change the order of the fields, select a field name in Selected, and click **Up** or **Down**. Click **Save** when finished.
    - The order of related lists on the page layout determines the order of related lists on the mini page layout. To change the order of related lists on the mini page layout, you must change the order of related lists on the page layout, then select the mini page layout and click **Save**.
5. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note

You can’t define mini page layouts for the Close Case Layout or the Log a Case Page and View Cases Page layouts on the Self-Service Portal.

You can define mini page layouts for the user object; however, you cannot add standard fields or related lists. Also, a customized mini page layout doesn’t display in the Agent console.

#### See Also

- [Set Up the Agent Console](https://help.salesforce.com/s/articleView?id=service.console_setup.htm&release=264.0.0&type=5 "You can quickly set up the Agent console so that users have all the information they need on one screen when working with Salesforce.")
- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&type=5&language=en_US)
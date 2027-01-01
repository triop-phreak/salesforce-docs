---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5732f039b5f44f2c8ae854871242771b0670b0204ed0f2155cb0ca277ff4dff
title: Update Records Inline from a List View in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/customviews_edit_inline_listview_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.customviews_edit_inline_listview_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d30be09096d6c19c282fddaf78d0a12b64844f110d6b95675a401206b4a3b2a0
description: Conveniently edit fields on records directly from a list view.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Update Records Inline from a List View in Lightning Experience

Conveniently edit fields on records directly from a list view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43238e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43238e62 ">To edit fields on records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43238e62 ">Edit on the object for the kind of record you’re editing</td>

          </tr>
        </tbody>
      </table>

Not all fields on records in a list view can be edited inline. To find out whether a field supports inline editing, hover over it and look for the pencil ![Pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/resources-global/_corporate/images/pencil.png). Non-editable cells have a lock ![Lock icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/lock_120.png). Inline editing doesn’t work for list views that contain multiple record types unless you select **Make inline edits in list views with multiple record types** in User Interface Settings. Otherwise, filter by a single record type before making inline edits.

As always, you can edit only the records that you have access to.

To edit fields in one row of a list view:

1. From the list, hover over the cell to edit, and then click ![Pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/resources-global/_corporate/images/pencil.png).
2. Make your change in the editable cell or cells.
    
    A **Save** button appears at the bottom of the list view.
3. Save your changes.
    
    If other people make inline edits to the same fields on a record simultaneously, only the most recent edit is saved.

- **[Considerations for Inline Editing in a List View in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.basics_customviews_lv_lex_considerations.htm&release=264.0.0&type=5)**  
    Consider these points when editing fields on records directly from a list view in Lightning Experience. These considerations also apply when editing records in a multiline layout in Lightning Experience.
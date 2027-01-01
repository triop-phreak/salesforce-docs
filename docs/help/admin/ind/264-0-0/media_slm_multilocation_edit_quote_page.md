---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8324c5bccc54f124f257379cd77b3dadb5e868bb3703f4b4ee4e6f2b670dc4fd
title: Edit the Quote Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_multilocation_edit_quote_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_multilocation_edit_quote_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59c908bcf0cad310c62f7dbbbf3b9a468d3c6793cf4042b02c3dcd2684d80b41
description: Improve the quoting experience by customizing the quote record page with transaction line editors and recipient wrappers.
products:
  - Media
release: "264"
---
# Edit the Quote Record Page

Improve the quoting experience by customizing the quote record page with transaction line editors and recipient wrappers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13144e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13144e62 ">To edit a record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13144e62 ">Edit on the object for the kind of record you’re editing</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Quotes**.
2. Open a quote record.
3. Click the Setup gear icon, and then select **Edit Page**.
4. Add the Quote Line Items tab and component:
    
    1. Add a new tab labeled Quote Line Items.
    2. From the Components list, search for Transaction Line Editor.
    3. Drag the component to the Quote Line Items tab.
    4. Configure the Display Columns to include the Recipient field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note The Split action is visible only if you add the Recipient field to the Display Column.
5. Add the Locations tab and component.
    1. Add a new tab labeled Locations.
    2. From the Components list, search for Recipient Wrapper.
    3. Drag the component to the Sites tab.
    4. Configure the display fields and organize fields as needed.
    5. Set the Recipient Type to Site.
6. Save the changes, and activate the page.
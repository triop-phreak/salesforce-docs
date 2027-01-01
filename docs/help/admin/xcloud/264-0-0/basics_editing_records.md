---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c35fc4d6909405b67fcdac8e11ea34f0f18e8a9ed9b7aea5b7be18e620048f9
title: Update Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_editing_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_editing_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ba648dee09220821b81922b5919c5dbbd1e4c00ad01ca7233c40a53b7a71dc1
description: Many Salesforce objects offer the convenience of inline editing for records. Updating custom object records is similar to updating standard object records. Whether you can access and change a custom object record, depends on your permissions.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Update Records

Many Salesforce objects offer the convenience of inline editing for records. Updating custom object records is similar to updating standard object records. Whether you can access and change a custom object record, depends on your permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42236e58">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42236e58 ">To edit records: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42236e58 ">Edit on the object for the kind of record you’re
              editing</td>

          </tr>
        </tbody>
      </table>

Not all fields on all objects can be edited inline. To find out whether a field supports inline editing, hover over it, and look for a pencil icon (![Pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/pencil.png)).

1. Find and open the record you want to edit.
2. Click **Edit**.
3. Enter or edit values in the fields.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_tip.png)
    
    Tip Salesforce Help includes field definitions for most objects. Search the help for the object name + “fields”. For example, if you’re creating or editing an account record, look up “Account Fields” in Salesforce Help.
4. Save your changes, when you finish entering or editing values.

If your edit is unsuccessful and returns an insufficient access error, contact your admin to check the sharing settings on the object.
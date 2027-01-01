---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6744acc94c7462ab16558baab2adac1641964279dd14dfd1b732ff93d90fb6d6
title: Manage Deleted Fields in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_manage_deleted_fields_classic.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_manage_deleted_fields_classic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cd2e2b50acbdd8358a2185f53d97de55e4d107b5b70ab3394e40fc4a5ce423b
description: Restore or permanently delete a custom field in Salesforce Classic.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Manage Deleted Fields in Salesforce Classic

Restore or permanently delete a custom field in Salesforce Classic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and
                <strong><strong>Database.com</strong></strong> Editions
              </p>
              <p style="margin-bottom:0;">Page Layouts and Lead Fields are not available in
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d154365e90">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154365e90 ">To restore deleted custom fields and relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154365e90 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154365e90 ">To permanently delete custom fields or relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154365e90 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the management settings for the field’s object, go to Fields.
2. Click **Deleted Fields** at the bottom of the list of custom fields and relationships. The number in parentheses indicates the total number of deleted custom fields for this object. For Performance and Unlimited Editions, the Deleted Fields link always displays. For other editions, this link displays only after you’ve deleted a custom field.
3. Use the list of deleted fields to perform these actions.
    1. To view details about a field, click the field label.
    2. To permanently remove the custom field and its data, click **Erase**.
    3. To restore the field and its data, click **Undelete**.
        
        If you undelete a custom field, manually restore attributes of the deleted field that weren’t automatically restored.

#### See Also

- [Manually Restore Attributes of Deleted Fields](https://help.salesforce.com/s/articleView?id=platform.fields_manually_restore_attributes.htm&release=264.0.0&type=5 "Custom fields consist of several attributes that provide additional information about the field. Some of these attributes are not restored automatically after a field is undeleted and must be restored manually.")
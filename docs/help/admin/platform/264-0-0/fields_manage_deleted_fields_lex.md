---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3f5a47996c09e0f77358e23002cc01d349d64e26149e2b59baf4e098de5a5d1
title: Manage Deleted Fields in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_manage_deleted_fields_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_manage_deleted_fields_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7cfe6ec0ae99b2fb00bf0ceada2032840a5fdae66e8e282bb7fb797b64c0f9d
description: Restore or permanently delete a custom field in Lightning Experience.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Manage Deleted Fields in Lightning Experience

Restore or permanently delete a custom field in Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50368e90">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50368e90 ">To restore deleted custom fields and relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50368e90 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50368e90 ">To permanently delete custom fields or relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50368e90 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the Object Manager page, click the name of the custom object.
2. Click **Fields & Relationships**.
3. To see a list of soft deleted fields, click **Deleted Fields** at the top of the Custom Fields & Relationships page.
4. From the list of deleted fields, perform the following actions:
    1. To permanently remove the custom field and its data, click **Erase**.
    2. To restore the field and its data, click **Undelete**.
        
        If you undelete a custom field, manually restore attributes of the deleted field that weren’t automatically restored.

#### See Also

- [Manually Restore Attributes of Deleted Fields](https://help.salesforce.com/s/articleView?id=platform.fields_manually_restore_attributes.htm&release=264.0.0&type=5 "Custom fields consist of several attributes that provide additional information about the field. Some of these attributes are not restored automatically after a field is undeleted and must be restored manually.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bded5d01adeaf58bdb03de232df7f0c60f43a1ab47f7373cd8288dba06f2d4d
title: Bulk Delete Inactive Picklist Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_picklist_delete_inactive_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_picklist_delete_inactive_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f57868c162171887a6a69c84ef513e9f78e40b8ea88c2de515c57716e5204db0
description: Managing your inactive picklist values and enforcing limits on the number of inactive values for custom picklists can improve performance and the overall health of your Salesforce org. If you have a picklist with a large number of inactive unused values, you can bulk delete them.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Bulk Delete Inactive Picklist Values

Managing your inactive picklist values and enforcing limits on the number of inactive values for custom picklists can improve performance and the overall health of your Salesforce org. If you have a picklist with a large number of inactive unused values, you can bulk delete them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133187e60">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133187e60 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133187e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

These rules apply when bulk deleting picklist values.

- This feature is available only for custom picklist fields on an object. It’s not available for standard or multi-select picklist fields, or for picklists on external objects.
- This feature is only for picklist fields that have defined values. It’s not available for picklist fields that use a global value set.
- This feature deletes inactive, unused picklist values. If a picklist value is inactive but still referenced in a record, the value isn’t deleted.
- After you delete unused values, if a picklist is unbound and the total number of inactive values falls below the limit, the field is set to a bound picklist.
- While the job that deletes inactive values runs, these actions are unavailable on that picklist field: Activate, Activate Selected, Deactivate, Deactivate Selected, Delete, Delete Selected, Replace, and Replace Selected. The buttons are enabled, but an error message is returned when you click them.
- While the job that deletes inactive values runs, changes to the picklist field via Metadata API are unavailable. You can retrieve data from the field, but you can’t create a picklist value, update the field or its values, delete the field or its values, or deploy the field.

Follow these steps to delete all inactive unused values from a picklist.

1. From Setup, in the Quick Find box, enter Object Manager, and then select your object.
2. Click **Fields & Relationships**, and then click the picklist field. In the Picklist Values Used section, you can see how many inactive picklist values the field has.
3. From the Inactive Values section of the picklist field, click **Delete Unused Values**.
4. Click **OK**. The job that deletes the inactive values runs in the background and the button becomes disabled.
    
    ![The Delete Unused Values button in the picklist Inactive Values pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/fields_picklist_delete_unused_values.png)

The job that deletes inactive values runs in the background. It can take some time to finish depending on the number of inactive values. A record of the change is added in the Setup Audit Trail.

To see the status of the job tasks, use the Background Jobs page. Deleting inactive picklist values involves three job tasks.

- Unused Picklist Values Delete Task (Final Delete)
- Unused Picklist Values Delete Task (Filter)
- Unused Picklist Values Delete Task (Prepass)

The job has completed successfully when the status of Unused Picklist Values Delete Task (Final Delete) is Completed.

After all the picklist values are deleted, you receive an email that tells you whether the deletion was successful or not. The email is sent to the email address associated with the user who initiated the deletion.

If you receive a success email and still see inactive picklist values in the Inactive Values section, those picklist values likely are referenced in a record. You can delete only picklist values that aren’t used in any records. To identify which records use the inactive picklist values that you want to delete, you can run a SOQL query or create a report.

#### See Also

- [Get a List of Custom Picklist Fields with Inactive Values](https://help.salesforce.com/s/articleView?id=platform.fields_get_picklists_with_inactive_values.htm&release=264.0.0&type=5 "Get email notifications when custom picklist fields have more than 4,000 inactive values and then use this information to bulk delete the inactive unused values. This feature is available only for custom picklists with predefined values.")
- [Picklist Limitations](https://help.salesforce.com/s/articleView?id=platform.picklist_limitations.htm&release=264.0.0&type=5 "The maximum number of characters that you can have in a picklist depends on the type of picklist. Each picklist value includes a line break and a return character that aren’t visible but that count in the character limit.")
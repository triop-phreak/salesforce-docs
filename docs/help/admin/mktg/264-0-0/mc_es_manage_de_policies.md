---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d4462c3f2fed35d782dbb58ec151bc35f7c9d6984d908bbe771af774d43fe2a
title: Manage Policies for an Email Studio Data Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_manage_de_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_manage_de_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b242b5f9e8860c2364e546ccdfc4aa834108e77d4050afcfc39c0c85d08b6d0b
description: If you have this feature enabled in Email Studio, the admin user for your account can allow or disallow users to delete a data extension, modify existing fields in a data extension, or add more fields to a data extension. Even if a user’s permission allows them to delete or update data extensions, the change control policy takes precedence over their permissions. If all users permissions for the account are set to deny for deleting data extension and deny for updating a data extension, the change control policy doesn’t need to be configured. Contact your account administrator if you would like to activate this feature.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Manage Policies for an Email Studio Data Extension

If you have this feature enabled in Email Studio, the admin user for your account can allow or disallow users to delete a data extension, modify existing fields in a data extension, or add more fields to a data extension. Even if a user’s permission allows them to delete or update data extensions, the change control policy takes precedence over their permissions. If all users permissions for the account are set to deny for deleting data extension and deny for updating a data extension, the change control policy doesn’t need to be configured. Contact your account administrator if you would like to activate this feature.

The change control policy provides more change control for specific data extension. By default, the change control policy is set to allow users to delete, modify, and add more fields as long as their user permissions allows them to make those actions. When Allow users to delete this Data Extension is unchecked, users with data extension delete permission set to allow can’t delete the data extension. When Allow users to modify existing fields in this Data Extension is unchecked, users with data extension update permission set to allow can’t modify the data extension. When Allow users to add more fields to this Data is unchecked, users with data extension update permission set to allow can’t modify the data extension.

Delete Data Extension Permissions: Fields Permissions:

- By checking Allow users to delete this Data Extension, users with delete permission can delete this data extension.
- By unchecking this box, no users are able to delete this data extension.

- By checking Allow users to modify existing fields in this Data Extension, users with update permissions can modify existing fields in this data extension. By unchecking this box, no users can modify existing fields in this data extension.
- By checking Allow users to add additional fields to this Data Extension, users with update permissions can add existing fields in this data extension. By unchecking this box, no users can add existing fields in this data extension.

If you have this feature enabled, the admin user for your account can enable or change the data retention policy for new data extensions. Contact your account administrator if you would like to activate the data retention policy feature. By default, the data extension retention policy deletes unused data extensions 6 months after the retention policy is enabled on the data extension. The deletion process runs most nights. If the process doesn’t complete in one run, the deletion will start where it left off on the next run. Retention settings must be enabled when creating a data extension. You can modify the data retention policy for existing data extension where retention settings were enabled at creation.

Data Retention Options:

- Retention Setting - Select On to ensure that the application deletes all records in the data extension at the same time.
    - Delete:
        - Individual Records - When this option is selected, the data extension is retained but the individual records inside the data extension are deleted.
        - All Records - When this option is selected, the data extension is retained but the records inside the data extension are deleted.
        - All Records and Data Extension - When this option is selected, the entire data extension and the records inside the data extension are deleted.
    - Period:
        - After - Enter the number of days after the data extension was created to wait before deleting.
        - Reset period on import - Check this box to extend the retention date following a new import to the data extension.
        - On - Select a specific date to delete.

This table shows how data retention settings for existing data extensions map to the new data retention policy settings when an account opts into enhanced subscriber features:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d22009e89">Field before opting into enhanced subscriber feature</th>
          <th class="slds-cell-wrap" scope="col" id="d22009e92">Field after opting into enhanced subscriber features</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Field before opting into enhanced subscriber feature" headers="d22009e89">Use Data Retention</td>
          <td class="slds-cell-wrap" data-label="Field after opting into enhanced subscriber features" headers="d22009e92">Retention Settings</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Field before opting into enhanced subscriber feature" headers="d22009e89">Use Object Based Retention</td>
          <td class="slds-cell-wrap" data-label="Field after opting into enhanced subscriber features" headers="d22009e92">Existing data extensions that have this field checked with one of the following
            selected: All Records and Data Extension.<p>Existing data extensions that don’t have this
              field checked has the following selected: Individual Records.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Field before opting into enhanced subscriber feature" headers="d22009e89">Delete Only Data At End Of Retention Period</td>
          <td class="slds-cell-wrap" data-label="Field after opting into enhanced subscriber features" headers="d22009e92">Existing data extensions that have this field checked and Use Object Based Retention
            checked have the following selected: All Records and Data Extensions. <p>Existing data
              extensions that don’t have this field checked and Use Object Based Retention checked have the
              following selected: All Records.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Field before opting into enhanced subscriber feature" headers="d22009e89">Retention Period</td>
          <td class="slds-cell-wrap" data-label="Field after opting into enhanced subscriber features" headers="d22009e92">After and the number entered</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Field before opting into enhanced subscriber feature" headers="d22009e89">Use Fixed Date</td>
          <td class="slds-cell-wrap" data-label="Field after opting into enhanced subscriber features" headers="d22009e92">On and the selected fixed date</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Field before opting into enhanced subscriber feature" headers="d22009e89">Reset Retention Period On Import</td>
          <td class="slds-cell-wrap" data-label="Field after opting into enhanced subscriber features" headers="d22009e92">Reset period on import</td>
        </tr>
      </tbody></table>

- **[Retention Policy Support with Triggered Sends](https://help.salesforce.com/s/articleView?id=mktg.mc_es_retention_policy_support_triggered.htm&release=264.0.0&type=5)**  
    If you use a TriggeredSendDataExtension in Email Studio with a triggered send, the data extension supports automatic data retention policies. When defining a triggered send with a data extension source, you specify how long to retain the data.
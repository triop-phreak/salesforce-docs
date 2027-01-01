---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 633f9ffcb4c4c3051db540cab8a05a3d431c25ae23a94f71a68e80b888846f17
title: Verify Feeds Role Permission Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_feeds_role_perm_verify.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_role_perm_verify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac137d92a30e9ed79849e1978391fc262162458ca8b08e4532798051d95f1394
description: To cancel running ETL jobs or manage feed files, ensure that the Cancel permission for the Feeds role is enabled.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Verify Feeds Role Permission Settings

To cancel running ETL jobs or manage feed files, ensure that the Cancel permission for the Feeds role is enabled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75892e37">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75892e37 ">To verify user roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75892e37 ">User permissions</td>

          </tr>
        </tbody>
      </table>

To verify appropriate Feeds role permissions:

1. From the main navigation, select **Settings** | **Users & Roles**.
2. Find your user account and view your assigned role.
3. Click the role to view the permission details.
4. Locate the Feeds settings.
    
    The Feeds role includes three levels.
    
     
    | Level | Description |
    | --- | --- |
    | View | Enables viewing feeds abnd their status. |
    | Update | Enables modifying fees settins and conditions. |
    | Cancel | Enables cancellation of running jobs abd managing feed files. |
5. Verify that the Feeds role has the **Cancel** permission checked.
    
    If the Feeds Cancel permission isn’t enabled, contact your account administrator. Account administrators have this permission enabled by default.

#### See Also

- [Manage ETL Running Jobs and Feeds](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_manage_jobs_and_feeds.htm&release=264.0.0&type=5 "By enabling the Cancel level for the Feeds permission setting, you can manage ETL jobs and feed files directly. This permission level provides the ability to cancel running jobs and archive files.")
- [How Canceled Files are Affected](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_canceled_file_affects.htm&release=264.0.0&type=5 "How canceled files are affected depends on the state of the job at the time it’s canceled.")
- [Disable or Re-Enable an ETL Feed](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_disable_or_reenable.htm&release=264.0.0&type=5 "Before you can cancel a running ETL job, you must first disable the ETL feed. You can re-enable a disabled ETL feed at any time.")
- [Cancel a Running ETL Job](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_cancel_running_job.htm&release=264.0.0&type=5 "With proper Feed role permission settings, you can cancel a running ETL job.")
- [Archive and Restore Files](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_archive_and_restore_files.htm&release=264.0.0&type=5 "You can archive files to prevent them from processing. You can restore archived files at any time.")
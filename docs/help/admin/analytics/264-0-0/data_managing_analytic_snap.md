---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 469d56e1e2f90cc4bb857975e94b405ace83af96ac1db6d34855c5ca244da76e
title: Manage Reporting Snapshots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/data_managing_analytic_snap.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.data_managing_analytic_snap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38ab41b3a9a1efd2322286977cfd2248c05513967c8f14925ba684a5630b8488
description: After you set up a reporting snapshot, you can view details about it and edit and delete it. From Setup, enter Reporting Snapshots in the Quick Find box, then select Reporting Snapshots to display the Reporting Snapshots page, which shows the list of reporting snapshots defined for your organization.
products:
  - Cross Cloud
release: "264"
---
# Manage Reporting Snapshots

After you set up a reporting snapshot, you can view details about it and edit and delete it. From Setup, enter Reporting Snapshots in the Quick Find box, then select **Reporting Snapshots** to display the Reporting Snapshots page, which shows the list of reporting snapshots defined for your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73401e84">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73401e84 ">
              <span id="data_managing_analytic_snap__SnapshotPermName"><a name="data_managing_analytic_snap__SnapshotPermName"><!-- --></a>To create, save, and schedule a reporting
                snapshot:</span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73401e84 ">
              <span id="data_managing_analytic_snap__SnapshotPermDesc"><a name="data_managing_analytic_snap__SnapshotPermDesc"><!-- --></a>Manage Reporting Snapshots</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73401e84 ">To run a reporting snapshot as a running user and add the results to a custom
              object, the running user must have:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73401e84 ">
              <p>Run Reports</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create on the target object</p>
            </td>

          </tr>
        </tbody>
      </table>

From the Reporting Snapshots page, you can:

- Select a list view from the View drop-down list to go directly to that list page, or click **Create New View** to define your own custom view.
- Define a new reporting snapshot by clicking **New Reporting Snapshot**.
- Update the reporting snapshot name, description, running user, source report, and target object by clicking **Edit** next to its name. Only users with the “Modify All Data” permission can choose running users other than themselves. If you have the “Customize Application” permission, enter a unique name to be used by the API and managed packages.
    
    If you change the source report or target object on a reporting snapshot with existing field mappings, the field mappings are deleted when you save the reporting snapshot. You can also view Summary Fields in Source Report and Fields in Target Object to see the number of summary or target fields, respectively.
- Delete a reporting snapshot by clicking **Del** next to its name. After the reporting snapshot is deleted, it cannot be restored from the Recycle Bin.
    
    When you delete a reporting snapshot, the source report and target object aren’t deleted; however, when the source report runs, it won’t load the target object with data.
    
    You can delete the schedule of when a reporting snapshot runs. You can’t stop or pause a reporting snapshot when it is running, nor can you delete its source report. To delete the source report, you must first remove the report from the reporting snapshot by changing the report in the Source Report drop-down list.
- Display detailed information about a reporting snapshot and customize it further by clicking its name. Then you can:
    
    - Click links in the Identification section that redirect you to the reporting snapshot running user, source report, and target object. In addition, you can view the preferred date and time at which the reporting snapshot will approximately run next in the Next Run field, and view the date and time at which it last ran in the Last Run field.
    - Click **Edit** in the Field Mappings section to further customize the fields mapped from the source report to the target object.
        
        The Reporting Snapshot Field Mappings section displays which source report fields are mapped to the target object's fields. You can view the number of fields in the source report available for mapping to the target object in the Columns in Source Report field. Also, you can view the number of fields available for mapping in the target object in the Fields in Target Object field.
    - Click **Edit** in the Schedule Reporting Snapshot section to schedule when to run the reporting snapshot.
        
        The Schedule Reporting Snapshot section displays details about when the reporting snapshot is currently scheduled to run.
    - The Run History section displays details about when the reporting snapshot ran. Details include:
        
        - The date and time at which the reporting snapshot ran
        - The name of the source report, target object, and running user
        - The time it took for the reporting snapshot to run
        - The total number of detail or summary rows in the source report, depending on the report type
        - The number of records created in the target object
        - Whether or not the reporting snapshot ran successfully
        
        Up to 200 records are stored in the Run History section. After 200 records are stored, the oldest record is automatically deleted and cannot be retrieved from the Recycle Bin.

#### See Also

- [Report on Historical Data with Reporting Snapshots](https://help.salesforce.com/s/articleView?id=analytics.data_about_analytic_snap.htm&release=264.0.0&type=5 "A reporting snapshot lets you report on historical data. Authorized users can save tabular or summary report results to fields on a custom object, then map those fields to corresponding fields on a target object. They can then schedule when to run the report to load the custom object's fields with the report's data. Reporting snapshots enable you to work with report data similarly to how you work with other records in Salesforce.")
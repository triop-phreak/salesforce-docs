---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d699794803e70a4b1aa16dc90bf6f9776f7af3c8fefdb59fbe0d91c34ef50a23
title: Prepare Reporting Snapshots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/data_setting_up_analytic_snap.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.data_setting_up_analytic_snap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f18b1dbf5d02b17c80d91dfd799a9fda1dcaa53b806f6eef95daae24dcce21a1
description: To set up a reporting snapshot, you need a source report and a target object with fields to contain the data in the source report.
products:
  - Cross Cloud
release: "264"
---
# Prepare Reporting Snapshots

To set up a reporting snapshot, you need a source report and a target object with fields to contain the data in the source report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74197e73">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74197e73 ">
            <span id="data_setting_up_analytic_snap__SnapshotPermName"><a name="data_setting_up_analytic_snap__SnapshotPermName"><!-- --></a>To create, save,
              and schedule a reporting snapshot:</span>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74197e73 ">
            <span id="data_setting_up_analytic_snap__SnapshotPermDesc"><a name="data_setting_up_analytic_snap__SnapshotPermDesc"><!-- --></a>Manage Reporting
              Snapshots</span>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74197e73 ">To run a reporting snapshot as a running user
            and add the results to a custom object, the
            running user must have:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74197e73 ">
            <p>Run Reports</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Create on the target
              object</p>
          </td>

        </tr>
      </tbody>
    </table>

To set up a reporting snapshot:

- Create a new custom report that includes the fields you want to load as records into a target object.
- Create a new custom object in which to store the records loaded from the source report.
- Create fields on the target object that will receive the source report's results when the reporting snapshot runs.

## Tips on Source Reports for Reporting Snapshots

- If you save a tabular source report with its details hidden, the report will not be available to include in a reporting snapshot. Furthermore, if you hide the details of a tabular source report included in a reporting snapshot, the reporting snapshot will fail when it runs. To verify that the details of the tabular source report are not hidden, view the report, click **Show Details**, and save the report. The **Show Details** button only displays if the report's details are hidden.
- When creating the source report for your reporting snapshot, note the names of the fields you added to the report, as those field names may be useful to you when you create fields on the target object in which to store the report results.
- You can choose any custom tabular or summary report as the source report, except legacy forecast reports, Quota vs Actual reports, and Leads by Source reports. The Source Report drop-down list does not display standard reports..
- You can include up to 100 fields in your source report.
- You can delete the schedule of when a reporting snapshot runs. You can’t stop or pause a reporting snapshot when it is running, nor can you delete its source report. To delete the source report, you must first remove the report from the reporting snapshot by changing the report in the Source Report drop-down list..
- If you select Load No Data in the Fields from Source Report column, no data will load into the corresponding field in the Fields in Target Object column when the reporting snapshot runs. .
- The (No fields with compatible data type) field displays in the Fields from Source Report column when a field on the target object does not match the data type of a field on the source report..

## Tips on Target Objects for Reporting Snapshots

Consider the following when setting up target objects for reporting snapshots:

- In Professional, Enterprise, Unlimited, Performance, and Developer Editions, use field-level security to make the target object's fields visible to the appropriate users.
- You can’t delete a custom object if it’s a target object in a reporting snapshot.
- The fields on the target object determine field mapping availability. For example, your source report may include ten fields, but if your target object includes one field, then you can only map one field in your reporting snapshot.
- You can add up to 100 fields to the target object.
- Target objects cannot contain validation rules or be included in a workflow.
- Reporting snapshots cannot contain target objects that trigger Apex code to run when new records are created..
- When a reporting snapshot runs, it can add up to 2,000 new records to the target object. If the source report generates more than 2,000 records, an error message is displayed for the additional records in the Row Failures related list. You can access the Row Failures related list via the Run History section of a reporting snapshot detail page.

## Tips on Reporting Snapshots

- Be aware of the type of license your Running User has. For example, if the Running User of a reporting snapshot has a Salesforce license, users who have Lightning Platform or Salesforce Platform One licenses will not be able to view it. Alternatively, if the Running User has a Lightning Platform or Salesforce Platform One license, users who have Salesforce licenses will be able to see the reporting snapshot. If you have users with Lightning Platform or Salesforce Platform One licenses, we recommend creating a separate reporting snapshot for them with a Running User that has a Lightning Platform or Salesforce Platform One user license.
- You can only map fields with compatible data types. For example, you can map a currency field to a number field.
- If you change the source report or target object on a reporting snapshot with existing field mappings, the field mappings are deleted when you save the reporting snapshot. You can also view Summary Fields in Source Report and Fields in Target Object to see the number of summary or target fields, respectively..
- You must map at least one field from the source report to one field on the target object or data will not load from the source report to the target object when the reporting snapshot runs.
- When a reporting snapshot is defined, deleted, or its source report or target object is changed, it is tracked in your organization's setup audit trail history.
- The Run History section on a reporting snapshot detail page displays details on when the reporting snapshot ran. Details include:
    - The date and time at which the reporting snapshot ran
    - The name of the source report, target object, and running user
    - The time it took for the reporting snapshot to run
    - The total number of detail or summary rows in the source report, depending on the report type
    - The number of records created in the target object
    - Whether or not the reporting snapshot ran successfully

#### See Also

- [Report on Historical Data with Reporting Snapshots](https://help.salesforce.com/s/articleView?id=analytics.data_about_analytic_snap.htm&release=264.0.0&type=5 "A reporting snapshot lets you report on historical data. Authorized users can save tabular or summary report results to fields on a custom object, then map those fields to corresponding fields on a target object. They can then schedule when to run the report to load the custom object's fields with the report's data. Reporting snapshots enable you to work with report data similarly to how you work with other records in Salesforce.")
- [Create a Custom Report in Accessibility Mode](https://help.salesforce.com/s/articleView?id=analytics.creating_a_new_custom_report.htm&release=264.0.0&type=5 "You can create a custom report using the custom report wizard.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 409426eec5fcb880b08f1d37091a07bb8f6a557399b01d7d3c956368818e73e1
title: Create a Custom Report Type for Approval History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/approval_history_custom_report_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.approval_history_custom_report_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b102e59880780249fe21979b782387ff4784570bdc6db47f28cf63b9384388c7
description: Before you can run reports on executed and in-progress approval processes and their steps, you must create a custom report type for approval process instances.
products:
  - Cross Cloud
release: "264"
---
# Create a Custom Report Type for Approval History

Before you can run reports on executed and in-progress approval processes and their steps, you must create a custom report type for approval process instances.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14199e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e75 ">To create, update, and delete custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e75 ">Manage Custom Report Types</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Report Types in the Quick Find box, then select **Report Types**.
2. Click **New Custom Report Type.**
3. Fill out the fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14199e139">For this field...</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14199e142">Do this action...</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="For this field..." class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e139 ">
                  <samp class="parmname">Primary Object</samp>
                </td>

                <td data-label="Do this action..." class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e142 ">
                  <p>Select Process Instance.</p>
                  <p style="margin-bottom:0;">A process instance represents one instance of an approval process.
                    A new process instance is created each time a record is submitted for approval.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="For this field..." class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e139 ">
                  <samp class="parmname">Report Type Label</samp>
                </td>

                <td data-label="Do this action..." class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e142 ">
                  <p>Enter a label. Users see this label when they create reports.</p>
                  <p style="margin-bottom:0;">Example: <kbd>Approval Process Instances</kbd></p>
                </td>

              </tr>
              <tr class="">
                <td data-label="For this field..." class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e139 ">
                  <samp class="parmname">Report Type Name</samp>
                </td>

                <td data-label="Do this action..." class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e142 ">Enter a unique name for the report type.</td>

              </tr>
              <tr class="">
                <td data-label="For this field..." class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e139 ">
                  <samp class="parmname">Description</samp>
                </td>

                <td data-label="Do this action..." class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e142 ">Enter a description. Users see this label when they create
                  reports.</td>

              </tr>
              <tr class="">
                <td data-label="For this field..." class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e139 ">
                  <samp class="parmname">Store in Category</samp>
                </td>

                <td data-label="Do this action..." class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e142 ">
                  <p>Select Administrative Reports.</p>
                  <p style="margin-bottom:0;">If you like, you can select a different category. Selecting
                    a category determines in which folder your users find the custom report type
                    when they create approval history reports.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="For this field..." class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e139 ">
                  <samp class="parmname">Deployment Status</samp>
                </td>

                <td data-label="Do this action..." class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e142 ">When you're ready to let all users access the report
                  type, select Deployed.</td>

              </tr>
            </tbody>
          </table>
4. Click **Next**.
5. Click the box under the primary object.
6. Select Process Instance Node.
    
    A process instance node represents an instance of an approval step. A new process instance node is created each time a record enters a step in an approval process. No process instance node is created when the record doesn’t meet the step criteria or if the approval process instance is otherwise completed without entering the step.
7. For the A to B relationship, select one of these options.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:38%">
              <col style="width:62%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14199e279">Option</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14199e282">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e279 ">Each "A" record must have at least one related "B" record.</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e282 ">
                  <p>The report includes only process instances that enter at least
                    one approval step to create a process instance node.</p>
                  <p style="margin-bottom:0;">The report
                    excludes process instances for records that were submitted for approval
                    but that didn't meet any step criteria.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e279 ">"A" records don't always have related "B" records.</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14199e282 ">The report includes all process instances.</td>

              </tr>
            </tbody>
          </table>
8. Click **Save**.

After the report type is deployed, notify the relevant users with the names of the category folder and the custom report type, so that they can start creating and running approval history reports.

#### See Also

- [Approval History Reports](https://help.salesforce.com/s/articleView?id=platform.approval_history_reports.htm&type=5&language=en_US)
- [Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US)
- [Build a Report in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.reports_builder_editing.htm&release=264.0.0&type=5 "Report Builder is a drag-and-drop tool for accessing your data quickly and comprehensively. Use it to set up new reports and edit existing ones.")
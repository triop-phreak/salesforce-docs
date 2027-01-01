---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87bc9d50100f539d375541b6caf20ec1ca374a8f64560a8a40ce611e68a876a8
title: Configure and Schedule Program and Benefit Summary Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_summary_calc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_summary_calc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b42f5199df7acf372df89c37c7fd6c4b87dafccf11f72456def6bee0ea7fafe5
description: To summarize program participation and benefit disbursement data, Program Management provides three Data Processing Engine definition templates. Use the Data Processing Engine to calculate attendance rates and to transform and summarize program enrollment and benefit disbursement data into new records. Clone, customize, and activate these templates. The Program Management Data Processing Engine Definitions are not scheduled to run automatically by default. To run them on a schedule, create a schedule-triggered flow.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Configure and Schedule Program and Benefit Summary Calculations

To summarize program participation and benefit disbursement data, Program Management provides three Data Processing Engine definition templates. Use the Data Processing Engine to calculate attendance rates and to transform and summarize program enrollment and benefit disbursement data into new records. Clone, customize, and activate these templates. The Program Management Data Processing Engine Definitions are not scheduled to run automatically by default. To run them on a schedule, create a schedule-triggered flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

Program Management provides these Data Processing Engine templates:

Aggregate Program Enrollment

Aggregates total program enrollments and active program enrollments across all programs.

Aggregate Benefit Assignment and Benefit Disbursement

Aggregates total quantity of benefit assignments and disbursements per benefit for current and previous years.

Calculate Benefit Session and Program Enrollment Attendance Rate

Aggregates the attendance rate for benefit sessions and programs. Two versions of this template are provided, one for data executed on the CRM Analytics platform type and one for data executed on the Data 360 platform type. Use the template that was designed for how you store your Salesforce data.

For more information about the Data Processing Engine aggregation calculations, see [Benefit](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_pm_objects_benefit_standard_fields.htm) and [Program](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/sforce_api_objects_program.htm) in the Nonprofit Developer Guide.

## Clone and Activate the Program Management Data Processing Engine Definition Templates

Preserve the original Data Processing Engine definition templates, and work with a cloned version, so that you can customize it for your specific needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11803e138">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11803e138 ">To customize program management:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11803e138 ">
                <p>Advanced Program Management permission set</p>
                <p>OR</p>
                <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11803e138 ">To clone and activate a Data Processing Engine definition:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11803e138 ">
                <p>Customize Application</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Modify All Data</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11803e138 ">To create a business automation flow:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11803e138 ">Manage Flows</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11803e138 ">To run a Data Processing Engine definition:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11803e138 ">
                <p>Customize Application</p>
                <p>AND</p>
                <p>Modify All Data</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Data Pipelines Base User</p>
              </td>

            </tr>
          </tbody>
        </table>

1. [Enable data pipelines](https://help.salesforce.com/s/articleView?id=xcloud.sdp_setup_enable.htm&language=en_US).
2. From Setup, in the Quick Find box, enter Data Processing Engine, and then select it.
3. Select a template.
    
    For example: select Aggregate Program Enrollment.
4. Click ![Show more icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_show_more_icon.png), and then select **Save As**.
5. Enter a name and then press Tab to automatically populate the API name.
6. Select **Program Management Rollups** as the process type.
7. Save your changes and activate your definition.
8. Similarly, clone and activate the Aggregate Benefit Assignment and Benefit Disbursement template and the Calculate Benefit Session and Program Enrollment Attendance Rate template.

## Create a Schedule-Triggered Flow to Run Data Processing Engine Jobs

To run the Data Processing Engine definitions at regular intervals, create a schedule-triggered flow. Alternatively, skip setting up a schedule-triggered flow and manually run the definitions from the Data Processing Engine builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11803e319">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11803e319 ">To customize programs and benefits:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11803e319 ">
                <p>Advanced Program Management permission set</p>
                <p>OR</p>
                <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11803e319 ">To manage a flow:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11803e319 ">Manage Flow app permission</td>

            </tr>
          </tbody>
        </table>

Running Data Processing Engine definitions count against the total processing time in your org. Talk to your account executive about purchasing more processing time if you anticipate that the schedule you set up is likely to exceed the total processing time you purchased. For the Aggregate Benefit Assignment and Benefit Disbursement template, create a schedule-triggered flow that uses formula resources for date data types.

1. From Setup, in the Quick Find box, enter Flows and then select **Flows**.
2. Click **New Flow**, and then select **Schedule-Triggered Flow**.
3. Set the start date and time and frequency that it runs.
4. Add an Action to the flow.
5. Select the DPE template that you cloned and activated.
    
    For example: select Calculate Benefit Session and Program Enrollment Attendance Rate.
6. Give the Action element a Label and API Name.
7. For the Aggregate Benefit Assignment and Benefit Disbursement definitions, add formula resources for date data types, and use the sample formulas listed here to customize the flow.
8. Save and activate the flow.

The DPE template calculations will run on the schedule you set, updating and refreshing the data according to the schedule you set. To make sure that the definitions don't stop running, [track your DPE usage in the Data Manager](https://help.salesforce.com/s/articleView?id=ind.dpe_usage.htm&language=en_US).

To run the Aggregate Benefit Assignment and Benefit Disbursement definitions, provide the schedule-triggered flow with formula resources for date data types. You can use these sample formulas in your flow.

Current Date

{!$Flow.CurrentDate}

Current Month Start Date

DATE(YEAR({!$Flow.CurrentDate}),MONTH({!$Flow.CurrentDate}),1)

Current Year Start Date

DATE(YEAR({!$Flow.CurrentDate}),1,1)

Previous Month Start Date

IF(MONTH({!$Flow.CurrentDate})=1,DATE(YEAR({!$Flow.CurrentDate}),12,1),DATE(YEAR({!$Flow.CurrentDate}),MONTH({!$Flow.CurrentDate})-1,1))

Previous Year Start Date

DATE(YEAR({!$Flow.CurrentDate})-1,1,1)

#### See Also

- [Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_intro.htm&type=5&language=en_US)
- [Monitor Your Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.task_monitor_batches.htm&type=5&language=en_US)
- [Run a Data Processing Engine Definition in Flows](https://help.salesforce.com/s/articleView?id=ind.dpe_run.htm&type=5&language=en_US)
- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [APEX Scheduler](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_scheduler.htm)
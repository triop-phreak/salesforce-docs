---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ede6937a61bbe2b0126cdff376acceafd7a22d09ae642ec86c59507a49f3c914
title: Track Attendance of Programs and Benefit Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_track_attendance_of_prgms_benefit_sessions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_track_attendance_of_prgms_benefit_sessions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4f543d27a62c88e06765c4646188ee9c0bee878d2e62af28cc738cf19976edd
description: Quickly understand participant engagement by viewing attendance rates for benefit sessions and program enrollments. These metrics provide valuable insights into the success of programs and benefit sessions.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Track Attendance of Programs and Benefit Sessions

Quickly understand participant engagement by viewing attendance rates for benefit sessions and program enrollments. These metrics provide valuable insights into the success of programs and benefit sessions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6507e59">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6507e59 ">To track attendance:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6507e59 ">
            <p>Advanced Program Management permission set</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
          </td>

        </tr>
      </tbody>
    </table>

Attendance summaries are available on Program Enrollment and Benefit Session records. Attendance is calculated on sessions and programs that have statuses of Completed. If you've customized status values in Salesforce, you can also customize the formulas in the Calculate Benefit Session and Program Enrollment Attendance Rate Data Processing Engine (DPE) template to work with those custom statuses.

The Attendance data is available on the Program Enrollment and Benefit Session page layouts, on the Details tab, under the Attendance Details section. The data included in the attendance summary includes the number of people who attended, the number of people who were marked as absent, and the overall rate of attendance for the session. If you’ve customized the page layouts, you can add the attendance summary data to the page layouts in Setup.

The attendance summary data helps you understand participant engagement at-a-glance. You can easily track key program success metrics and share them with funders.

#### See Also

- [Configure and Schedule Program and Benefit Summary Calculations](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_summary_calc.htm&release=264.0.0&type=5 "To summarize program participation and benefit disbursement data, Program Management provides three Data Processing Engine definition templates. Use the Data Processing Engine to calculate attendance rates and to transform and summarize program enrollment and benefit disbursement data into new records. Clone, customize, and activate these templates. The Program Management Data Processing Engine Definitions are not scheduled to run automatically by default. To run them on a schedule, create a schedule-triggered flow.")
- Configure and Schedule Program and Benefit Summaries
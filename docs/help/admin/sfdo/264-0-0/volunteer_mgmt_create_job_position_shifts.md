---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6337d701b1fd195c81af1e93cafab9f03986caad409a0d18f8d2549a4fb4fc7b
title: Create Job Position Shifts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/volunteer_mgmt_create_job_position_shifts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_create_job_position_shifts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43a2e8dae78edcd2422b93b82112afdea0b45fa58599d4afebe664ab4ecd49e7
description: A job position shift is a specific work shift that’s associated with a job position or a related recurrence schedule. After developing a volunteer initiative and creating job positions for it, create work shifts that volunteers who meet the position qualifications can fill.
products:
  - Nonprofit
release: "264"
---
# Create Job Position Shifts

A job position shift is a specific work shift that’s associated with a job position or a related recurrence schedule. After developing a volunteer initiative and creating job positions for it, create work shifts that volunteers who meet the position qualifications can fill.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Volunteer Management is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35089e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35089e71 ">To create job position shifts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35089e71 ">Manage Volunteer Data permission set</td>

          </tr>
        </tbody>
      </table>

Create job positions before you create job position shifts.

To create individual shifts for any job position, from the Job Position Shifts page, click **New**. To create a schedule of multiple shifts for a job position, or to create multiple one-time shifts, do so from the Job Position page.

1. From the Job Position page, click **Create a Shift Schedule**.
    
    The Create a Shift Schedule window opens.
    
    If you don’t see the Create a Shift Schedule action button, click ![Open action menu button options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/nonprofit_cloud/images/down_60.png), and then select **Create a Shift Schedule**.
2. Set a start date and time.
3. Set and end date and time.
4. Set the maximum number of volunteers who can be assigned to the scheduled shifts.
    
    The number of volunteer assignments are limited to this shift capacity.
5. To set a recurring schedule based on this shift, click **Add Schedule** and then select **Add Recurring Schedule**.
    1. Set the start date and time, the end date and time, and the maximum number of volunteers who can be assigned to the scheduled shifts.
    2. Select a recurrence option.
        
        For example, select Weekly or Biweekly to set the days of the week for the shift. Or select Monthly to have the shift occur once per month until the set end date or after completing the number of recurrences set. To set a daily schedule, select Weekly, and then select all the days of the week.
    3. Set the end date or the number of shift recurrences to end the schedule after.
6. To add another one time or recurring schedule to this job position, click **Add Schedule**.
7. Save your work.

The new shift is shown on the Job Position Shifts page. An alphanumeric name is automatically assigned to the shift.

SEE ALSO:

- [Create Job Positions](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_create_job_positions.htm&release=264.0.0&type=5 "After you create volunteer initiatives, create job positions that support those initiatives. Job positions are customized roles for working your initiatives with shifts and qualifications that help you match the perfect volunteers for the initiatives.")
- [Match Volunteers to Volunteer Initiative Job Positions and Shifts](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_match_to_job_positions_and_shifts.htm&release=264.0.0&type=5 "Find volunteers by using smart matching criteria to search for the right volunteers for an initiative’s job position and job position shifts. The matching criteria include qualifications, shift or date-and-time range, location. Intelligently matched volunteers are the closest fit for the open shifts of a volunteer initiative and position.")
- [Assign Volunteers](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_assign_volunteers.htm&release=264.0.0&type=5 "Efficiently schedule volunteers to shifts and positions by using Nonprofit Cloud's Volunteer Management tools. To maintain adequate coverage of your volunteer initiatives, assign volunteers individually to shifts.")
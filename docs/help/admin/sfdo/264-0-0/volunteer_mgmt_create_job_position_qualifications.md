---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3c517141355dd07ef8df25e3dc506646eb84b0d205190cbc17418aebcb9f763
title: Create Job Position Qualifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/volunteer_mgmt_create_job_position_qualifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_create_job_position_qualifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 982c40b05b4c2d122d7c9c7f36ab3531fe685d294df1c35aa11b3d699b4429af
description: After you create a job position, create qualifications to make sure that volunteers meet the requirements for the job position. Job position qualifications are additive and apply only to the specific job position. Set qualifications to help you determine who's the right volunteer for the job.
products:
  - Nonprofit
release: "264"
---
# Create Job Position Qualifications

After you create a job position, create qualifications to make sure that volunteers meet the requirements for the job position. Job position qualifications are additive and apply only to the specific job position. Set qualifications to help you determine who's the right volunteer for the job.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Volunteer Management is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25379e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25379e71 ">To create job position qualifications:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25379e71 ">Manage Volunteer Data permission set</td>

          </tr>
        </tbody>
      </table>

Job positions define specific roles that link directly to broader, generic-type positions. For example, an organization that offers tutoring services could have Virtual Tutor as a position and Algebra Virtual Tutor-Pacific Time as a related job position. Job position qualifications describe the requirements for those specific jobs.

1. From the Job Position Qualifications page, click **New**.
    
    The New Job Position Qualification window opens.
2. Select the job position that this qualification is for, or [create one](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_create_job_positions.htm&release=264.0.0&type=5 "After you create volunteer initiatives, create job positions that support those initiatives. Job positions are customized roles for working your initiatives with shifts and qualifications that help you match the perfect volunteers for the initiatives.").
3. For the Qualification Reference Record, select either **Competency** or **Examination**.
    
    1. To make the qualification standard a demonstrated competency, select **Competency**.
    2. To make the qualification standard an exam, select **Examination**.
    
    If the examination or competency doesn’t exist, create one.
4. If applicable, enter a qualification level, select a proficiency level, and enter a description for the qualification.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)
    
    Note To match volunteers to a position or job position, set a qualification level on both the position qualification and job position qualification. You can map qualification level integers to proficiency level dynamic values, such as Beginner, Intermediate, or Expert. You can also map them to values like Desired, Preferred, or Mandatory.
5. Save your work.

The job position qualification saves to the Job Position Qualification page. Salesforce automatically assigns an alphanumeric name to the new qualification.

SEE ALSO:

- [Create Job Positions](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_create_job_positions.htm&release=264.0.0&type=5 "After you create volunteer initiatives, create job positions that support those initiatives. Job positions are customized roles for working your initiatives with shifts and qualifications that help you match the perfect volunteers for the initiatives.")
- [Create Job Position Shifts](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_create_job_position_shifts.htm&release=264.0.0&type=5 "A job position shift is a specific work shift that’s associated with a job position or a related recurrence schedule. After developing a volunteer initiative and creating job positions for it, create work shifts that volunteers who meet the position qualifications can fill.")
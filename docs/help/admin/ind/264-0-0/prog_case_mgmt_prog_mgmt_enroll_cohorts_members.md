---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e97998ba9d91abca1626090ab0fb76f607af10be62360bfcbe9ad4fe8c14e8a6
title: Manage Program Cohorts and Cohort Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_enroll_cohorts_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_enroll_cohorts_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65277690a88f0907dfbd5782557129ab879ae8f48bf1ff58db403b6259e1f6e8
description: Group participants together in a program, and track them as a group—or cohort—over time. Remove a cohort member and retain their history in the cohort.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Manage Program Cohorts and Cohort Members

Group participants together in a program, and track them as a group—or cohort—over time. Remove a cohort member and retain their history in the cohort.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16072e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16072e64 ">To manage cohorts and cohort members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16072e64 ">
              <p>Advanced Program Management permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create Program Cohorts and Add Cohort Members

To group program participants, create a cohort and add members. For example, track participants in the spring cycle as one cohort and participants in the fall cycle as another cohort.

1. From Setup, in the Quick Find box, enter **Program and Benefit Management Settings**, and then turn on these settings:
    - Create and manage your programs, benefits, and goals.
    - Allow users to access all benefit assignment and goal assignment records when the user has access to the benefit assignment and goal assignment's parent records.
    - Create and manage program cohorts.
2. In the Program Management app navigation menu, select **Program Cohorts**.
    1. Click **New**.
    2. Name the program cohort.
    3. Select the program that the cohort is for.
    4. Enter a **Start Date**.
    5. For additional information, select a status, enter an end date, enter the maximum number of members for the cohort, and add a description.
    6. Save your work.
3. To add cohort members, go to the program cohort's Program Cohort Members related list, and then click **New**.
4. Select the program enrollment for the program cohort member.
    
    A program enrollment can be active in a cohort only one time.
5. Save your work.

## Remove a Participant from a Cohort

To remove someone from a cohort, update the person's Program Cohort Member record. When you remove a cohort member, Salesforce keeps their history of being part of the cohort and the date that you removed them.

1. In the Program Management app navigation menu, select **Program Cohorts**.
2. From the Program Cohort Members related list, select the program cohort member that you want to remove.
3. Edit the record and select **Removed From Cohort**.
4. Save your changes.
    
    If the Removal Date field is blank, Salesforce sets the removal date to the current date when you save your changes.
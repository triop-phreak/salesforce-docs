---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ece443e7eb9088cf86e7e067f03a077e3b280fc165cdb1c713e013bace596565
title: Case Referral Intake Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_case_referral_intake_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_case_referral_intake_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6be59404fb4c5a459acf9e64915e8addbe58d865d8ca47f3f68298bece988de2
description: Complete the tasks required to prepare your org for Case Referral Intake.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Case Referral Intake Prerequisites

Complete the tasks required to prepare your org for Case Referral Intake.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_case_referral_intake_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Case Referral Intake. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3938e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3938e64 ">To access referral settings and objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3938e64 ">
              <p>Case Referral permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3938e64 ">To enable Discovery Framework:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3938e64 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3938e64 ">To enable case referrals, enable Omnistudio settings, and edit picklists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3938e64 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

## Enable Case Referral Intake

Turn on the case referrals setting so that you can create and manage referrals for the individuals that you support.

1. From Setup, in the Quick Find box, enter Program and Case Management, and then select **Case Referrals Settings**.
2. Turn on Create and manage referrals.

## Turn on Discovery Framework

The case referral intake flow uses Discovery Framework, a data model for efficiently collecting and managing Omniscript form data. Turn on Discovery Framework so that you can use Case Referral Intake.

1. From Setup, in the Quick Find box, enter Discovery Framework, and then, under Discovery Framework, select **General Settings**.
2. Turn on Discovery Framework.

## Enable Standard Omnistudio Runtime

To enable standard Omnistudio runtime so that you can create a referral intake flow that uses Omnistudio components, turn off the Omnistudio managed package runtime.

1. From Setup, in the Quick Find box, enter Omnistudio Settings, and then select it.
2. Turn off Managed Package Runtime.

## Enable and Set Up Omni-Channel

To route incoming referral requests to the most qualified, available intake agents, caseworkers, case managers, or other staff members, enable Omni-Channel on referrals.

Omni-Channel integrates into the console in both Salesforce Classic and Lightning Experience. For information on how to set up Omni-Channel, see [Set Up Omni-Channel](https://help.salesforce.com/s/articleView?id=service.service_presence_intro.htm&type=5&language=en_US).

Omni-Channel is recommended but not required for Case Referral Intake.

## Create Referral Categories

Define categories for case referrals. For example, create categories for the referral type, such as Employment, Rent Assistance, Housing, Food, Transportation, and Education.

1. From Setup, in Object Manager, select **Referral**.
2. Click **Fields & Relationships**, and then click **Category**.
3. Create Category picklist values for referral intake.
    
    For example, add the values Employment and Housing.
4. Save your work.

After you create the picklist values, make sure that the Category field appears on the Referral page layout that you’re using. See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).

## Create Referral Intake Case Participant Roles and Statuses

When an intake agent creates a case for a referral, they add case participants. Each participant has a role and a status. Salesforce provides some default values for the Role and Status picklists. Verify what’s included in your org, and create other values as needed for case referral intake.

1. From Setup, in Object Manager, select **Case Participant**.
2. Click **Fields & Relationships**, and then click **Role**.
3. Create Role picklist values for referral intake. For example:
    - Client, Referrer, Participant, and Provider
    - Parent/Guardian, Minor, Family Member, and Legal Representative
    - Student, Advisor, Counselor, and Mentor
    - Child, Primary Caregiver, Referrer, and Foster Care Provider
4. Save your work.
5. Click **Fields & Relationships**, and the click **Status**.
6. Create Status picklist values for referral intake.
    
    For example, add the values New, In Review, Approved, Enrolled, and Rejected.
7. Save your work.
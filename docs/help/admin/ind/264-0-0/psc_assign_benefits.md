---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20f144aaf89ba009a03ccd3da504145ab8586725df8daa3cad82510b2f2e6a6e
title: Assign and Disburse Benefits to Eligible Applicants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_assign_benefits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_assign_benefits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b905403cffb8af001bb8213853fe065a5321009a9f3edddad5c22ba83b751d20
description: Assign benefits to eligible applicants and disburse the benefits by using flows in Public Sector.
products:
  - Public Sector
release: "264"
---
# Assign and Disburse Benefits to Eligible Applicants

Assign benefits to eligible applicants and disburse the benefits by using flows in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66357e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66357e65 ">To create and edit benefit assignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66357e65 ">Program and Benefit Management Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66357e65 ">To disburse benefits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66357e65 ">Benefit Disbursement Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66357e65 ">To open, edit, and run flows in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66357e65 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

## Assign Benefits to Eligible Applicants

Manually assign benefits to eligible applicants.

1. From the App Launcher, find and select **Benefit Assignments**.
2. Click **New**.
3. For Benefit, search for and select the applicable benefit, such as **LIHEAP**.
4. For Program Enrollment, search for and select the applicable program, such as **Enrollment for LIHEAP Assistance**.
5. For Parent Record, search for and select the individual application record of the eligible applicant.
6. Select start and end dates and times.
7. Enter the total approved amount, next payout date, entitlement amount, and remaining amount.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note If you plan to run the schedule-triggered flow to disburse benefits, these fields are required.
8. Save your changes.
9. To disburse the benefit and to see the schedule of upcoming disbursements, click **View Disbursements**.

## Run a Schedule-Triggered Flow to Disburse Benefits

Customize and use a provided flow to generate benefit disbursements for eligible applicants, including large volumes of disbursements, at a specified frequency.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **Create Disbursements and Adjustments**.
3. In the Start node, click **Edit**.
4. Specify a start date, start time, and frequency for the flow, and click **Done**.
5. Click **Activate**.

## Run a Flow to Disburse Benefit Assignments

Although we recommend using a schedule-triggered flow to generate benefit disbursements, if necessary you can use a provided flow to disburse benefits on a case-by-case basis.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **Create Disbursement**.
3. Click the **Create Disbursement Record** action and then click **Edit Element**.
4. For Benefit Assignment ID, enter the ID from the benefit assignment record’s Lightning URL. For example, if the Lightning URL for the benefit assignment record is `https://[domain]/lightning/r/BenefitAssignment/0nDDD0000000EVj2AM/view`, then enter the ID 0nDDD0000000EVj2AM.
5. Click **Done** and then run the flow.
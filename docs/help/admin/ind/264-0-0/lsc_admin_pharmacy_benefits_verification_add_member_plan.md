---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 560a93b0f0583db53780ca366b81b784d72e42de3c2235f2f68814803c1f0512
title: Add a Member Plan and Identifier
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_add_member_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_add_member_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea9312d0e4580960f6426e8dc57d6af202df2b10f7c53e3f1395416cda1c339c
description: Create a member plan to represent the details of the insurance coverage for a member or a subscriber.
products:
  - Life Sciences
release: "264"
---
# Add a Member Plan and Identifier

Create a member plan to represent the details of the insurance coverage for a member or a subscriber.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d253464e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d253464e66 ">To create member plan records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d253464e66 ">
              <p>Health Cloud Starter (for Life Sciences Cloud) permission set </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Health Cloud Foundation (for Health Cloud) permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you create member plans, create person account records for patients.

1. Create a Member Plan.
    1. From the App Launcher, find and select **Member Plans**.
    2. Click **New**.
    3. Enter a name for the member plan.
    4. In Member, select a patient.
    5. Enter the member number.
    6. Enter the group number.
    7. In Plan, select the purchaser plan that the patient purchased.
    8. In Payer, select the account for the payer organization.
    9. Enter the date that the member plan is effective from. If necessary, enter the date that the plan is effective until.
    10. Select **Active** as the status.
    11. In Primary/Secondary/Tertiary, select a value to indicate whether this plan is the primary, secondary, or tertiary plan.
    12. In Relationship to Subscriber, select a value.
    13. Save your changes.
2. Create an identifier.
    1. From the App Launcher, find and select **Identifiers**.
    2. Click **New**.
    3. In the parent record, select **Member Plan**, and enter the member plan that you created for the patient.
    4. In ID Value, enter the value specific to your country or region.
    5. Enter the source system.
    6. Save your changes.
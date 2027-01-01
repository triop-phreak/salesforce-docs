---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8f5e8db26be014c4ac17ceaf4e733846fee8225a947e22c362068ffc385fac0
title: Configure the Use BRE Rules to Update CSR Status Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_configure_use_bre_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_configure_use_bre_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a7f7a3c946dcd907ebf81e6eb9e05426dff5b75741693207829d1a12ff98b70
description: Automate clinical service request updates by configuring a flow that evaluates business rules against patient referral data. This setup eliminates manual status changes by using a prebuilt decision table and expression set to process work types and insurance details.
products:
  - Health
release: "264"
---
# Configure the Use BRE Rules to Update CSR Status Flow

Automate clinical service request updates by configuring a flow that evaluates business rules against patient referral data. This setup eliminates manual status changes by using a prebuilt decision table and expression set to process work types and insurance details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d107226e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107226e68 ">To manage picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107226e68 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107226e68 ">To edit or activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107226e68 ">Manage Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107226e68 ">To create, edit, activate, and delete an expression set or decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107226e68 ">Rule Engine Designer</td>

          </tr>
        </tbody>
      </table>

Before you start this task, make sure that your org has the required Business Rules Engine (BRE) licenses (`BRERuntimeAddOn` and `BREDesignerAddOn`) .

1. [Clone](https://help.salesforce.com/s/articleView?id=ind.bre_manage_expression_sets.htm&language=en_US) the Patient Referral Expression Set and the Patient Referral Decision Table.
2. Add [Data to the Decision Table](https://help.salesforce.com/s/articleView?id=ind.bre_upload_csv_dt.htm&language=en_US). Make sure that your .csv file has these four headers in this order: WorkType, CSRStatusReason, InsuranceStatus, and CSRStatus.
3. Add these exact values to the Clinical Service Request Status picklist.
    - New
    - Processing
    - Waiting for Response
    - Manual Review Needed
    - Rejected
    - Accepted
    - Scheduled
    - Completed
    - Closed - No Appointment
4. Add these exact values to the Clinical Service Request Status Reason picklist.
    - Missing Information
    - Manual Required
    - Complex Work Type
    - Inactive Insurance
    - No Rule Match
    - Ready for Prior Authorization
5. Verify that the Use BRE Rules to Update CSR Status flow is active. If you changed the name of the expression set or decision table when you cloned them, update their values in the Invoke Prior Authorization Decision Table element in the flow.

#### See Also

- [_Salesforce Help_: Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US)
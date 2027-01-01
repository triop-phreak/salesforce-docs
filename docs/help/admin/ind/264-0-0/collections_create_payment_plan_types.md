---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6f6d38d04bdffa435615d7cf2ab2fe0df58fdf1db8486a9aa66de1054ecf0c7
title: Define Payment Plan Types to Create Payment Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_create_payment_plan_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_create_payment_plan_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8166791430cb086ac422dce7735f11ddafe5eb10b758b40698f6329e01fd9e4
description: To help customers meet their payment commitments during financial hardship, it’s important to offer flexible payment options tailored to their financial account types and debt situations. To facilitate this, create payment schedule distribution methods, and the corresponding payment schedule treatment records, and payment schedule treatment detail records.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Define Payment Plan Types to Create Payment Plans

To help customers meet their payment commitments during financial hardship, it’s important to offer flexible payment options tailored to their financial account types and debt situations. To facilitate this, create payment schedule distribution methods, and the corresponding payment schedule treatment records, and payment schedule treatment detail records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9958e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9958e68 ">To create payment schedule distribution method records, payment schedule treatment
              records, and payment schedule treatment detail records: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9958e68 ">Collections and Recovery Admin permission set</td>

          </tr>
        </tbody>
      </table>

Create different payment plan types by defining payment schedule distribution methods. For example, you can offer a Weekly Payment Plan: 12-months schedule, or a Monthly Payment Plan: 12-months schedule. A payment schedule treatment contains a lookup to a distribution method. After you set up these payment schedule distribution methods, you must also create the corresponding payment schedule treatment and payment schedule treatment detail records.

1. To create payment schedule distribution method record, follow these steps. Repeat these steps to create payment schedule distribution method records for each payment plan type you intend to define.
    1. From the App Launcher, find and select **Payment Schedule Distribution Methods**, and click **New**.
    2. Enter the distribution method name. For example, Weekly Payment Plan: 12-months schedule.
    3. Select a distribution method type. For example, if you plan to define a weekly payment plan, then select the distribution method type as Weekly.
    4. Enter the distribution count, which indicates the total number of payments to be made. For example, if you plan to define a Weekly Payment Plan: 12-months schedule, then enter the distribution count as 52.
    5. Specify the description and save your changes.
2. To create payment schedule treatment record, follow these steps. Repeat these steps to create payment schedule treatment records for each payment schedule distribution method that you have created earlier.
    1. From the App Launcher, find and select **Payment Schedule Treatments**, and click **New**.
    2. Enter a name. For example, Weekly Payment Plan: 12-months schedule.
    3. Select **Draft** as the payment schedule treatment status.
    4. Select **User Action** as the payment trigger source.
    5. Specify a description.
    6. To guide the user in selecting the most suitable payment plan, specify a payment plan tag. For example, requires approval or recommended.
    7. Select Approval Required if the payment plan type you define needs approval from senior management.
        
        If a payment schedule treatment record requires approval, [make sure that you set up a payment approval process](https://help.salesforce.com/s/articleView?id=sfdo.ofm_create_approval_processes.htm&language=en_US). If a payment requires approval‌, the payment schedule status and the corresponding payment schedule item status are automatically set to Approval Pending. After the payment is approved, make sure that the approval process updates the payment schedule status to Accepted and the corresponding payment schedule item status to Processing.
    8. Save your changes.
3. To create payment schedule treatment details record, follow these steps. Repeat these steps to create payment schedule treatment detail records for each payment schedule treatment record that you created earlier.
    1. From the App Launcher, find and select **Payment Schedule Treatment Details**, and click **New**.
    2. Select the payment schedule distribution method to which you want to link this payment schedule treatment detail record. For example, Weekly Payment Plan: 12-months schedule.
    3. Select the payment schedule treatment record to which you want to link this payment schedule treatment detail record. For example, Weekly Payment Plan: 12-months schedule.
    4. Specify the description.
    5. Select **Percentage** as the installment payment type.
    6. For Percentage, enter 100.
    7. Select **User Input Date** as the processing date reference.
    8. Enter the date offset as 0.
    9. Select the payment method selection type.
    10. Save your changes.
4. To activate a payment schedule treatment record, follow these steps. Repeat these steps for each payment schedule treatment record that you created earlier.
    1. From the App Launcher, find and select **Payment Schedule Treatments**.
    2. Open a payment schedule treatment record that you created earlier.
    3. Select **Active** as the payment schedule treatment status.
    4. Save your changes.
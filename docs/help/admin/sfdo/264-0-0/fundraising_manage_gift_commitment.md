---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ac1ecb29b48487095efd2f09b566f00cb7f942030c488a5f6153c5c35cbc680
title: Manage Recurring Gift Commitments in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_manage_gift_commitment.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_manage_gift_commitment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 911a9d7d59a446ee08903e2c91d66c8d7db0ddb6b617a58ef422d7bf21320422
description: You can change the gift amount, schedule, and payment instrument details of a gift commitment. When you update the gift commitment record, Fundraising automatically processes the commitment and its associated records, such as the transaction and schedule.
products:
  - Nonprofit
release: "264"
---
# Manage Recurring Gift Commitments in Nonprofit

You can change the gift amount, schedule, and payment instrument details of a gift commitment. When you update the gift commitment record, Fundraising automatically processes the commitment and its associated records, such as the transaction and schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12786e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d12786e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d12786e36 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions with Nonprofit Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

When making schedule changes to a recurring gift commitment, if the effective dates of the updated schedule match the schedule start and end dates, the update is effective for the entire schedule. Otherwise, the schedule is split in this way:

- The end date of the original schedule is changed to a day before the effective start date.
- A schedule is created, and the start and end dates become the effective to and from dates.
- If the effective end date is earlier than the original end date, another schedule is created. The new schedule's start date is a day later than the effective end date, and the original end date doesn’t change.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note To change a gift commitment, you must have delete permission for the associated gift transaction records.

When you change a gift commitment, a record of the change is added to the Gift Commitment Change Attribution Log. This section, on the Related tab of the Gift Commitment or Account page, contains the details of the change. The Change Per Day Amount field in the log represents the amount of the upgrade or downgrade, broken down per day of the schedule. The campaign and outreach source code for the change are also captured in the log.

If the gift commitment upgrade is intended for an additional campaign, the Gift Default Designations automatically attributes the commitment (and the transactions) to multiple campaigns in the ratio that they influenced the gift amount. This attribution provides immense value when you determine the donor lifetime value and analyze the ROI calculation for each of the campaigns.

- **[Upgrade or Downgrade a Recurring Gift Commitment in Nonprofit](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_upgrade_downgrade_recurring_gift_commitment.htm&release=264.0.0&type=5)**  
    You can change the amount of a recurring gift commitment, the schedule, or what the gift is allocated for.
- **[Change the Dates of a Recurring Gift Commitment in Nonprofit](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_update_gift_commitment_dates.htm&release=264.0.0&type=5)**  
    Change the start and end dates of a gift commitment schedule.
- **[Change the Payment Method of a Recurring Gift Commitment in Nonprofit](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_update_payment_method_gift_commitment.htm&release=264.0.0&type=5)**  
    You can specify different payment methods for specific periods within a commitment schedule.
- **[Pause or Resume a Recurring Gift Commitment in Nonprofit](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_pause_resume_schedules_recurring_gift_commitment.htm&release=264.0.0&type=5)**  
    Pause a recurring gift commitment to temporarily discontinue or skip some installments in an associated gift commitment schedule. You can resume the commitment when the donor is ready to restart payment. If you pause a schedule after its start date, the unpaid gift transactions with due dates that fall within the pause period are removed.
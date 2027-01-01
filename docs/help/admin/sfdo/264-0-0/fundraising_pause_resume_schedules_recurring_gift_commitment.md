---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed86de764d886e5b2b1263865a65bddb7b6ef3ea9b7e9f310797c521db6753ef
title: Pause or Resume a Recurring Gift Commitment in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_pause_resume_schedules_recurring_gift_commitment.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_pause_resume_schedules_recurring_gift_commitment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b951c84897ed597b4a988498fae5bb782ca95c5b97195bc875b01954fbc67ed
description: Pause a recurring gift commitment to temporarily discontinue or skip some installments in an associated gift commitment schedule. You can resume the commitment when the donor is ready to restart payment. If you pause a schedule after its start date, the unpaid gift transactions with due dates that fall within the pause period are removed.
products:
  - Nonprofit
release: "264"
---
# Pause or Resume a Recurring Gift Commitment in Nonprofit

Pause a recurring gift commitment to temporarily discontinue or skip some installments in an associated gift commitment schedule. You can resume the commitment when the donor is ready to restart payment. If you pause a schedule after its start date, the unpaid gift transactions with due dates that fall within the pause period are removed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31085e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d31085e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d31085e36 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions with Nonprofit Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31085e82">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31085e85">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31085e82 ">To pause or resume a recurring gift
            commitment:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d31085e85 ">
            <p style="margin-bottom:0;" dir="ltr">FundraisingAccess permission set</p>
          </td>

        </tr>
      </tbody>
    </table>

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Commitments**.
2. ​Select the gift commitment that you want to change.
3. To pause a schedule, click ![Show More](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/actions_menu.png)and then select **Pause**.
    1. Select the gift commitment schedule.
    2. Select the pause dates.
        
        If you pause a schedule after its start date, the schedule splits and a new schedule with the type Pause Transactions is created for the specified period.
    3. Save your changes.
4. To resume a schedule, click ![Show More](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/actions_menu.png)and then select **Resume**.
    1. Select the paused schedule.
    2. Select the date to resume the commitment.
    3. Save your changes.
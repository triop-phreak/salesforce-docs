---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3815dca6292e4904e13940fcab16ffeab920004aaa8336ea10cb7d780b94fec
title: Pause or Resume a Recurring Gift Commitment in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_pause_resume_schedules_recurring_gift_commitment.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_pause_resume_schedules_recurring_gift_commitment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcc88f3062d9052693648c806d2e879fbb0bafc159fcb26c7756bd4d0243f9b5
description: Pause a recurring gift commitment to temporarily discontinue or skip some installments in an associated gift commitment schedule. You can resume the commitment when the donor is ready to restart payment. If you pause a schedule after its start date, the unpaid gift transactions with due dates that fall within the pause period are removed.
products:
  - Education Cloud
release: "264"
---
# Pause or Resume a Recurring Gift Commitment in Education

Pause a recurring gift commitment to temporarily discontinue or skip some installments in an associated gift commitment schedule. You can resume the commitment when the donor is ready to restart payment. If you pause a schedule after its start date, the unpaid gift transactions with due dates that fall within the pause period are removed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29143e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d29143e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d29143e36 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29143e85">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29143e88">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29143e85 ">To pause or resume a recurring gift
            commitment:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d29143e88 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission
                set</a></p>
          </td>

        </tr>
      </tbody>
    </table>

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Commitments**.
2. ​Select the gift commitment that you want to change.
3. To pause a schedule, click ![Show More](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/actions_menu.png)and then select **Pause**.
    1. Select the gift commitment schedule.
    2. Select the pause dates.
        
        If you pause a schedule after its start date, the schedule splits and a new schedule with the type Pause Transactions is created for the specified period.
    3. Save your changes.
4. To resume a schedule, click ![Show More](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/actions_menu.png)and then select **Resume**.
    1. Select the paused schedule.
    2. Select the date to resume the commitment.
    3. Save your changes.
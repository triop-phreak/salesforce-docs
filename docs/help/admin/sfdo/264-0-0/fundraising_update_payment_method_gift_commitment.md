---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5428c600798d3d2bfa5bde8fae22053b0177e8a404fa811c88711da8813804b1
title: Change the Payment Method of a Recurring Gift Commitment in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_update_payment_method_gift_commitment.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_update_payment_method_gift_commitment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c211ba90e353356e9fae34e1caa5ae7d29058ab177f228c20db5691fae887fd3
description: You can specify different payment methods for specific periods within a commitment schedule.
products:
  - Nonprofit
release: "264"
---
# Change the Payment Method of a Recurring Gift Commitment in Nonprofit

You can specify different payment methods for specific periods within a commitment schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23678e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d23678e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d23678e36 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23678e82">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23678e85">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23678e82 ">To change the payment of a recurring gift commitment:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d23678e85 ">
            <p style="margin-bottom:0;" dir="ltr">FundraisingAccess permission set</p>
          </td>

        </tr>
      </tbody>
    </table>

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Commitments**.
2. Select the gift commitment that you want to change.
3. Click ![Show More](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/actions_menu.png) and then select **Update Payment Method**.
4. Select the schedule that you want to change.
5. Select a payment method and enter any associated payment instrument information, such as Last 4 and expiration dates.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)
    
    Note A payment method of ACH or credit card, and at least the Last 4 field populated, adds a payment instrument lookup to the schedule. This lookup creates a payment instrument record if none previously existed.
6. Select the effective start date.
7. If needed, select the effective end date, an update reason, and the campaign that the commitment applies to.
    
    If the new payment method applies to the entire schedule, in the effective start and end date fields, select the schedule start and end dates.
    
    Unpaid gift transactions with due dates that fall within the new effective dates are removed after the commitment is processed.
8. Save your changes.
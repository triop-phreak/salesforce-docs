---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e66268f7ea7297d7e8f1f84f5bbf2a4f784bf7c466a9340ee86f65e3bd517fe8
title: Change the Payment Method of a Recurring Gift Commitment in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_update_payment_method_gift_commitment.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_update_payment_method_gift_commitment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec57b85d0066f1166df575c159945d46df230a845244bccf1a1df8c8d3cf1405
description: You can specify different payment methods for specific periods within a commitment schedule.
products:
  - Education Cloud
release: "264"
---
# Change the Payment Method of a Recurring Gift Commitment in Education

You can specify different payment methods for specific periods within a commitment schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141909e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d141909e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d141909e36 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141909e85">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141909e88">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d141909e85 ">To change the payment of a recurring gift commitment:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d141909e88 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
          </td>

        </tr>
      </tbody>
    </table>

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Commitments**.
2. Select the gift commitment that you want to change.
3. Click ![Show More](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/actions_menu.png) and then select **Update Payment Method**.
4. Select the schedule that you want to change.
5. Select a payment method and enter any associated payment instrument information, such as Last 4 and expiration dates.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note A payment method of ACH or credit card, and at least the Last 4 field populated, adds a payment instrument lookup to the schedule. This lookup creates a payment instrument record if none previously existed.
6. Select the effective start date.
7. If needed, select the effective end date, an update reason, and the campaign that the commitment applies to.
    
    If the new payment method applies to the entire schedule, in the effective start and end date fields, select the schedule start and end dates.
    
    Unpaid gift transactions with due dates that fall within the new effective dates are removed after the commitment is processed.
8. Save your changes.
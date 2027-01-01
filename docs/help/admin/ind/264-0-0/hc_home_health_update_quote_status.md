---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8ba1bcb1a545b7873b49e0cea79a2dafda95a87b592095fdd364de22168ad2f
title: Update Status for Quotes Approved by Patients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_update_quote_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_update_quote_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d5cd9ecee7cbe6e96c705da47e566dc1c12ae5a75d3163b974e7ff87dc344f1
description: As a care coordinator, update the status of quotes after your patients review and approve the final budget. If your patient approves the budget, you can set the quote status to Approved and schedulers can subsequently initiate the home visit scheduling.
products:
  - Health
release: "264"
---
# Update Status for Quotes Approved by Patients

As a care coordinator, update the status of quotes after your patients review and approve the final budget. If your patient approves the budget, you can set the quote status to Approved and schedulers can subsequently initiate the home visit scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on
                license
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d224034e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224034e62 ">To update quote status:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224034e62 ">Home Health Quote</td>

          </tr>
        </tbody>
      </table>

The location of the user interface where you can manage budgets and quotes depends on how your Salesforce admin configures your org. If you can’t find the user interface, ask your Salesforce admin for help.

1. From the App Launcher, find and select **Home Health**.
2. From the Accounts tab, open the patient’s record page.
3. On the Quote tab, select the quote that you want to update.
    
    The Quote record page appears.
4. On the Detailed tab, set the status of the quote to **Approved**.

Schedulers can start with the home visit scheduling process for the approved quotes.

#### See Also

- [_Salesforce Help_: Set Up Quoting and Budgeting for Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_quoting_budgeting.htm&type=5&language=en_US)
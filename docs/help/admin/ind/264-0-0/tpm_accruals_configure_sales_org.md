---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0653b3e8c39868d04236b64a5c9309ca0729ca1a892ca3e9cdcdbe66faf3105
title: Configure Accruals for a Sales Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_accruals_configure_sales_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_configure_sales_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fefaba75d3230ca9c4771b7f6955902205574f05ea390da54586896541c69f82
description: Activate accruals for each sales organization individually. You can configure the specific fields that control how accruals are processed.
products:
  - Consumer Goods
release: "264"
---
# Configure Accruals for a Sales Org

Activate accruals for each sales organization individually. You can configure the specific fields that control how accruals are processed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade
                Promotion Management, Data Cloud, and CRM Analytics are enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57412e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57412e66 ">To configure accruals for sales org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57412e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sales Organization**.
2. Open the sales organization record that you want to configure.
3. Click **Edit**.
4. Under Accrual settings, perform these steps.
    1. Select **Enable Accruals**.
        
        ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_warning.png)
        
        Warning After you enable accruals for a sales org, you can't disable it.
    2. Enter the Accruals Start Date.
        
        This field defines the start date for accrual processing. Tactics with dates before this date aren't included in accrual calculations.
    3. Select the Accrual Rounding Precision.
        
        This option controls the decimal precision for accrual calculations. You can select rounding up to six decimal places. The value defaults to 2.
    4. To differentiate accrual data between multiple sales organizations, enter the Accrual Usage Tag.
        
        This field identifies Trade Promotion Management accrual data and links it to a sales organization in Data Cloud.
5. Click **Save**.
6. Trigger the SF Data Sync for Sales Organization.
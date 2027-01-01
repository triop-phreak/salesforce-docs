---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f85f1b65eb92e0c69bddbaead6c1aec8893a300f27072c8ea13c7a4600bdf9aa
title: Copy Processing Services Data to a Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_sandbox_data_source_clone.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_sandbox_data_source_clone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4fb8db5e5b3289429533e27dd38a407edf1c753af24d3dbda444da9d13a06ad
description: After you clone or refresh a sandbox, copy the CG Processing Services data when no operations occur in the source org. This practice ensures that your sandbox is a replica of the source org.
products:
  - Consumer Goods
release: "264"
---
# Copy Processing Services Data to a Sandbox

After you clone or refresh a sandbox, copy the CG Processing Services data when no operations occur in the source org. This practice ensures that your sandbox is a replica of the source org.

### Required Editions

You can copy the CG Processing Services data from the production org or any of its existing sandboxes when you clone:

- A full copy sandbox from a production org.
- A full copy sandbox from a full copy sandbox.
- A partial copy sandbox from a partial copy sandbox.

Before you copy processing services data to a sandbox, ensure that:

- Your sandbox contains the oldest sales organization record created in the source org.
- You pair and sync your sandbox with the Consumer Goods Cloud Processing Services.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_warning.png)

Warning While the data source is extracted, don't use integration APIs to perform database operations such as inserting data.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important If you create a sandbox with only Salesforce data, reactivate the custom calendars of the sales organization after you run SFDataSync. See [Reactivate Custom Calendar After Cloning a Sandbox](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_reactivate_custom_calendar.htm&release=264.0.0&type=5 "When you create or refresh your sandbox without cloning the data, and if your sales organization has custom calendar and business years, then reactivate the custom calendar on Salesforce.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97661e98">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97661e98 ">To schedule cloning of a data source</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97661e98 ">CG Cloud Processing Services Register</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Processing Services Pairing App**.
2. Click ![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/down_arrow.png), and then select **Clone Data Source**.
3. Select the Salesforce org ID from which you want to copy the CG Processing Services data.
4. Enter the Salesforce Org ID to confirm the Salesforce org.
5. Schedule a time for cloning.
    
    The scheduled time must be at least one hour later than the current time.
6. Click **Schedule**.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57e28b05e06f1816a3be57073795d3f8a1bf564d42f2eac48faeb3dac29b0c11
title: Modify Ecommerce Marketing Insights Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mark_ecomm_app_modify.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mark_ecomm_app_modify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b0e933020e458b09aa4cab74c99a7dd766bd714208f6c517d0e1f6dc30e3ed8
description: You can add or remove data streams and change how your data is mapped.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Modify Ecommerce Marketing Insights Settings

You can add or remove data streams and change how your data is mapped.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53908e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53908e38 ">To modify Marketplace apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53908e38 ">Admins</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Cloud Intelligence, on the Marketplace tab, select **Apps**.
2. Click **Installed Solutions**, and select the Ecommerce Marketing Insights app.
3. In the top right, click **Settings**.
4. To add or remove a data stream, select a data stream and make your changes.
5. To change or add a metric, select **Mapping**.
    
    The TotalOrderRevenue and MediaCost fields must be mapped. You can’t save without mapping them.
    
    ![ecomm\_settings\_map](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_ecomm_settings_update.png)
6. From the dropdown menu, select the metric.
    
    Only currency-type metrics are available.
7. Save your changes.
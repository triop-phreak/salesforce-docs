---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfc62622d466e502e8c2f407f912929eaa3c43a60bd71baf12c5599e2a43fca7
title: Embed Reports on Promotion Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_embedding_rtr_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_embedding_rtr_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ac96b63d0e5634433823efd3cde9b47a421f9da79ef7ae5f2577a6973ea9e10
description: To see the impact of a promotion on an account plan, embed an account plan real-time report on the Promotion page. The report appears at the top of a promotion record and the KPIs can be filtered—for example, by the promotion record's account and year.
products:
  - Consumer Goods
release: "264"
---
# Embed Reports on Promotion Record Page

To see the impact of a promotion on an account plan, embed an account plan real-time report on the Promotion page. The report appears at the top of a promotion record and the KPIs can be filtered—for example, by the promotion record's account and year.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41801e37">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41801e37 ">To embed reports on the Promotion record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41801e37 ">CGCloud Real-Time Reporting Admin</td>

          </tr>
        </tbody>
      </table>

In your promotion KPI set, create a KPI subset that includes all the promotion KPIs to be shown in the account plan report. Then, create a report that includes the account or promotion KPIs. Whenever you make changes to the promotion, you can see the real-time impact in the report. However, this changes aren’t saved in the account plan. To ensure that the changes to your account plan report are saved, flag the promotion KPI that you want to save with “promotionoverride": true.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Only account plan reports are supported by the embedded RTR component.

```
"kpidimension": [
      {
        "name": "Plan",
        "type": "filter",
        "measures": [
          {
            "name": "PYShipment",
            "label": "AP Volume"
          },
          {
            "name": "ProPlanTotalVolume",
            "label": "Promo Volume",
            "promotionoverride": true
          },
          {
            "name": "AccountVolume", // this KPI is calculated by adding AP Volume and ProPlanTotalVolume
            "label": "Total Account Volume"
          }
        ]
```

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Click **Edit** next to Promotion Record Page.
3. Drag Smart UI RTR Component on to the page.
4. Select the component type.
5. Enter the report name.
6. In the UI Mapping field of this lightning component, enter the name of the component added in the UIMapping section of the report metadata JSON.
7. Enter a title for the UI component.
8. If you want the UI component to be collapsed when the app page is opened, select **Start Collapsed**.
9. Enter the maximum height (in pixels) of the UI component.
10. Save and activate the page.
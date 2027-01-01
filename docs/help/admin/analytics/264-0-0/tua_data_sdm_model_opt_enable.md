---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 823e521451ca2f60f648230339583fdac90e6ee80a6530bd4b30dd279313761b
title: Enable Semantic Model AI Optimization (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm_model_opt_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_model_opt_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27e5504c63e66a621d0f46294036c7a93740f9b59250b64fdc3d8dcf548ef64d
description: To begin using Semantic Model Optimization, an administrator must first enable it.
products:
  - Tableau Next
release: "264"
---
# Enable Semantic Model AI Optimization (Beta)

To begin using Semantic Model Optimization, an administrator must first enable it.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Semantic Model AI Optimization is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29661e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29661e67 ">To add data model objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29661e67 ">Tableau Next Admin</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the administration page of Tableau Next and go to the Settings page.
2. Enable SDM AI Optimization (Beta).

Enabling Semantic Model AI Optimization (Beta) triggers a scan of all semantic models. A persistent label—Optimize Model—appears in the semantic model builder to show the AI-readiness strength of your models. The label is updated dynamically as you make changes.
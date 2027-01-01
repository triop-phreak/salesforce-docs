---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40ce1ce68b733b6240ce988ad98f26c7478754caa2dc142d1bf35fb1ca63700a
title: Activate and Deploy Sales Methodology Data to Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_inspection_opportunity_scoring_deploy_methodology.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_opportunity_scoring_deploy_methodology.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 531a423578584cbe8440a7553c92e57db427d4cfb0ecfb59007afd0277833eac
description: Improve the accuracy of your opportunity scores by incorporating your sales methodology data. This is an optional step. Making this data available to Data 360 helps the scoring model evaluate factors like MEDDIC scores to better determine deal health.
products:
  - Sales Cloud
release: "264"
---
# Activate and Deploy Sales Methodology Data to Data 360

Improve the accuracy of your opportunity scores by incorporating your sales methodology data. This is an optional step. Making this data available to Data 360 helps the scoring model evaluate factors like MEDDIC scores to better determine deal health.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong> and <strong>Unlimited</strong> editions with Sales Cloud. In <strong>Enterprise</strong> Edition with Sales Cloud, this feature requires the Agentforce or Revenue Intelligence add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27841e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27841e61 ">To set up Sales Methodology:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27841e61 ">Customize Application AND Modify All Data</td>

          </tr>
        </tbody>
      </table>

Before you activate these settings, verify that Data Cloud is provisioned and enabled for your org.

1. To activate a sales methodology, see [Set Up a Sales Methodology](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_set_up_methodology.htm&release=264.0.0&type=5 "Standardize how your sales reps qualify and manage deals by using a structured sales methodology. Define your methodology so your teams can assess deal health, follow a consistent process, and improve win rates.").
2. From the gear menu, select **Salesforce Go**, and then search for **Opportunity Score** on the Salesforce Go Home page.
3. To make your sales methodology data available for scoring, in the Complete the Required Steps section, click **Set It Up** next to Deploy Sales Methodology Data to Data 360.
4. Install **Sales Methodology Data Kit**. See [Deploy Data Kit Components in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_kits.htm&type=5&language=en_US).
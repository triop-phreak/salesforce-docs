---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81f7377131eb62270f71f935cc57508defd07583be05ff59d143d1a75c631ca0
title: Create a Data Enrichment With Data 360 Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_enrich_dc_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_enrich_dc_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f7886a357c881083101557eaf8298ebe6e03f8af681cc4ccff1077c9f383dec
description: You can enhance your data in Marketing Intelligence using multiple methods. Use Data 360 Data Model Objects (DMO) to normalize your data for better consistency and insights.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Create a Data Enrichment With Data 360 Objects

You can enhance your data in Marketing Intelligence using multiple methods. Use Data 360 Data Model Objects (DMO) to normalize your data for better consistency and insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6978e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6978e75 ">To enrich your data using <span>Data 360</span> objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6978e75 ">Marketing Intelligence Admin </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Marketing Intelligence**.
2. On the Data Management tab, select **Data Enrichment**.
3. Click **New Enrichment**, and select **Enrichment Source**.
4. Select a data space, name the enrichment, select the dimension, add an optional description, and then click **Next**.
5. On the Data Objects tab, select a data object, and click **Next**.
    
    When you select an object, its associated dimensions are listed on the right.
    
    ![data object tab for enrichment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/mc_mi/images/mc_mi_enrich_dc.jpg)
6. Preview the enrichment. You can edit the ‌column names or set a dimension as a key.
    
    The key determines how enrichment data joins the data model object (DMO). By selecting a key, each enrichment row maps correctly to the corresponding DMO records, allowing new fields to be added and used for analysis.
7. To specify how a raw value appears in your data, expand Enrichment Properties and edit the values.
8. Preview your data, and click **Create**.

Your enriched data is available on the Data Enrichment tab for reporting, dashboard visualization, and analysis.
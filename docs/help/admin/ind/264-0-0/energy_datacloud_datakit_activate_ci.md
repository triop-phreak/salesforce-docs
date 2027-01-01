---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 043bda1955b16507f6c333e7c7c7c6858dfb0aa9f42925e1c86f598a156f3a6a
title: Deploy Calculated Insights from the Energy and Utilities Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_datacloud_datakit_activate_ci.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_datacloud_datakit_activate_ci.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06ae0ec9e3b6267f17b64dc39a9c1adac17f1b8f9eca1667087238793f6bec8a
description: To use the calculated insights in the Energy and Utilities data kit, deploy the calculated insights from the installed data kit in Data 360. A calculated insight is a multidimensional metric that you can analyze and use to build segments. The data kit includes Monthly Consumption By Service Point and Comparative Monthly Consumption calculated insights.
products:
  - Energy and Utilities
release: "264"
---
# Deploy Calculated Insights from the Energy and Utilities Data Kit

To use the calculated insights in the Energy and Utilities data kit, deploy the calculated insights from the installed data kit in Data 360. A calculated insight is a multidimensional metric that you can analyze and use to build segments. The data kit includes Monthly Consumption By Service Point and Comparative Monthly Consumption calculated insights.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104800e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104800e72 ">To use <span>Data 360</span> for Energy and Utilities Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104800e72 ">
              <p>Salesforce org: Energy and Utilities Cloud Features</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><span>Data 360</span> org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you deploy the data kit, ingest your meter data and map it to the Commodity Usage data model object. When you don't map the Commodity Usage, the calculated insights fail with the error cannot find FactTable ssot\_\_CommodityUsage\_\_dlm. See [Ingestion of External Energy and Utilities Data Into Data 360](https://help.salesforce.com/s/articleView?id=ind.energy_datacloud_ingest_data.htm&release=264.0.0&type=5 "To ingest external Energy and Utilities data into Data 360, connect your external data sources to Data 360. You can also bring in data from external billing systems.").

1. From Setup, in the Quick Find box, enter Developer Tools, and then select **Data Kits**.
2. Select the **EnergyAndUtilities Data Kit**.
3. Click **Deploy**.
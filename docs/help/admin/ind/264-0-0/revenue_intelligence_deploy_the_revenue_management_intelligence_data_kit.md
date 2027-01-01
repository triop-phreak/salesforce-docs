---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7672250aee0765156c87988c8100e8ca60ae90c6a6a89d2e1dd3b5ab3461d87f
title: Deploy the Revenue Management Intelligence Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_deploy_the_revenue_management_intelligence_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_deploy_the_revenue_management_intelligence_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70e19b716a959f84ccb2ea60e08a9069f36359b8a4626b09938972e9f92fa762
description: To view components such as data streams, calculated insights, and data graphs from Data 360, deploy the Revenue Management Intelligence data kits from Data 360 in your Salesforce org.
products:
  - Revenue Cloud
release: "264"
---
# Deploy the Revenue Management Intelligence Data Kit

To view components such as data streams, calculated insights, and data graphs from Data 360, deploy the Revenue Management Intelligence data kits from Data 360 in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions
              with Revenue Cloud.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">To use the Billing Analytics feature, you must have the <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">the Revenue Cloud Advanced license and the Revenue
                  Cloud Billing license</a> of Revenue Cloud. Contact your Salesforce account
                executive for more information.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25944e88">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25944e88 ">To deploy the data kit components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25944e88 ">Data Cloud Architect</td>

          </tr>
        </tbody>
      </table>

The data kit bundles that you find are based on your functional area in Revenue Cloud . Use these data kits to create data streams that connect your Salesforce org to Data 360. Data streams help you install data bundles which contain stream source objects.

1. From the App Launcher, find and select **Data Cloud**.
2. Select **Data Streams**.
3. Click **New**.
4. Select **Salesforce CRM**, and then click **Next**.
5. Select a Salesforce org to deploy the data kit.
    
    You can select either the current org or a [companion org](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connections.htm&language=en_US).
6. Choose the relevant data bundles under Standard Bundles that align with your functional area in Revenue Cloud.
    
    1. To use Subscription Analytics and Pricing Analytics, select **Asset Bundle** and **Pricing Bundle**.
    2. To use Dynamic Revenue Orchestrator Analytics, select **DRO Bundle**.
    3. To use Billing Analytics, select **Common Billing Bundle** and **Advanced Billing Bundle**.
    
    You must install the data bundles individually.
7. Click **Next**.
8. Verify the objects under your selected bundle, and click **Next**.
9. Then, verify the fields associated with the objects in the bundle, and select **Next**.
10. Select a data space, and click **Next**.
11. Verify that the data model objects for the selected bundle are available and click **Deploy**.
12. Similarly, deploy the remaining bundles included in your data kit.

#### See Also

- [Delete a Companion Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_delete.htm&type=5&language=en_US)
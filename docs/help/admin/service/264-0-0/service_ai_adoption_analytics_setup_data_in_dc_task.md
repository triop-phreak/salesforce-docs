---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1270ace65c1958eccff3e46c0955a687c15586c20e3da24780c3b99cb00de029
title: Set Up Service Data in Data 360 for Service AI Adoption and Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_ai_adoption_analytics_setup_data_in_dc_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_ai_adoption_analytics_setup_data_in_dc_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3aa355cc460da8539fb0872b5736a78f6a8b4333cba8c2d2d194f9cc80507fb7
description: Next, deploy the Service data bundles as data streams in Data 360.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set Up Service Data in Data 360 for Service AI Adoption and Analytics

Next, deploy the Service data bundles as data streams in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102132e63">Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102132e63 ">To manage <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102132e63 ">
              <p>Data Cloud Architect permission set</p>
              <p>OR</p>
              <p>Data Cloud User
                permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Data Cloud One User permission set for companion orgs</p>
            </td>

          </tr>

        </tbody>
      </table>

1. From the App Launcher, find and open **Data Cloud.**
2. In Data Cloud, go to the Data Streams tab and click **New**.
3. Select the Salesforce CRM connected data source and click **Next**.
4. Select your connected Salesforce org.
    
    If there’s only one Salesforce org connected to Data 360, it’s selected by default.
5. Select **Data Bundles**, then select the Service data bundle, and click **Next**.
6. Select the default data space and click **Next**.
    
    The installed objects and fields appears. Don’t remove the data objects, fields, or mappings because Service AI Adoption and Analytics relies on the standard installation to populate the dashboards correctly.
7. Click **Deploy**.
    
    The Service data bundle deploys data streams. The Data Streams tab shows the progress. When the data streams show an active status, you’re ready to continue.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note When a data bundle is added, Data 360 credit consumption starts. You can monitor the consumption from your Org62 account page or contact your Account Executive.
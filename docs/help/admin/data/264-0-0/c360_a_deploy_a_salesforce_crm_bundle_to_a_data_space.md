---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 126a7c9f0d197f16748540a6a319f45d9c1291c5075da914dff2975ead3c1318
title: Deploy a Salesforce CRM Bundle to a Data Space
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_deploy_a_salesforce_crm_bundle_to_a_data_space.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_deploy_a_salesforce_crm_bundle_to_a_data_space.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a73cf5f808d65da593c7b4700758d561e258a0628f16edae0252e10507bfb4b8
description: Add Salesforce CRM data to a Data 360 data space based on the mapping. You can deploy only a standard data bundle to a data space.
products:
  - Data 360
release: "264"
---
# Deploy a Salesforce CRM Bundle to a Data Space

Add Salesforce CRM data to a Data 360 data space based on the mapping. You can deploy only a standard data bundle to a data space.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with add-on license: <strong>Data Spaces</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d156783e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156783e61 ">To deploy a CRM bundle:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156783e61 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>
          </tr>
        </tbody>
      </table>

1. In Data 360, go to the Data Streams tab, and click **New**.
2. Select **Salesforce CRM**, and click **Next**.
3. Select a Salesforce org. If you have only one Salesforce org connected to Data 360, it’s selected by default.
4. Select a data bundle, and click **Next**.
    
    ![Salesforce CRM bundle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_salesforce_org_and_data_bundle.png)
5. Select a data space. You can select only one data space.
6. Optionally select the data fields to deploy, and click **Next**. By default, all data fields are deployed.
7. Optionally set filters.
8. Click **Deploy**.

#### See Also

- [_Salesforce Help_: Connect Data](https://help.salesforce.com/s/articleView?id=data.c360_a_connectors.htm&release=264.0.0&type=5 "Data sources are ingested into or connected to Data 360 in different ways with specific requirements and steps that an admin configures before creating a data stream.")
- [_Salesforce Help_: Ingest Data](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm&release=264.0.0&type=5 "To get started with Data 360, you connect a data source, through either data federation or data ingestion. Data federation sets up direct connectivity with data sources. It uses a zero copy integration that eliminates the need to ingest data into Data 360. During data ingestion, data is brought into Data 360 in its original form and stored in a data lake object (DLO).")
- [_Salesforce Help_: Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&release=264.0.0&type=5 "Create a data stream to begin the flow of data from a Salesforce CRM data source to Data 360 for processing and unification.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01feca3aedf8b2f5d77c9caadf0e458868e1256f6d61d78dee0c3c771ba601eb
title: Connect a Published Data Source (PDS) to a New Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_data_models_pds_create_sm.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_create_sm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5df9e51a9d7d05370ab28c374f0ca9d9124a31b93c3a93eac89c2c74960bfc77
description: Once a trusted connection between your Salesforce org and Tableau Cloud site is configured, you can create a model in the Data 360 Semantic Layer by connecting to the appropriate PDS.
products:
  - Data 360
release: "264"
---
# Connect a Published Data Source (PDS) to a New Semantic Model

Once a trusted connection between your Salesforce org and Tableau Cloud site is configured, you can create a model in the Data 360 Semantic Layer by connecting to the appropriate PDS.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d17369e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17369e63 ">To create a semantic model with a PDS:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17369e63 ">
              <p>Data Cloud Architect permission set</p>
              <p>AND</p>
              <p>Semantic Models permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Tableau Next license</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note You must have CRUD access to semantic models.

1. In Data Cloud, go to the Semantic Layer tab.
2. Click **Create New Model**.
    
    ![Create SM from Tableau PDS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/sl_create_model_from_pds.png)
3. Select **Create from Tableau**, then click **Next**.
    
    The Choose Published Data Source screen opens.
4. Enter the full Site URL, including /site/<site-name>/ in the path. Example: https://us-east-1.online.tableau.com/#/site/pdsprod.
5. Enter the Site ID of the Tableau site you want to connect to. The Site ID corresponds to the site’s URL.
    1. In the Tableau Cloud site, browse to the PDS you want to use.
    2. From the actions menu •••, select **Share**.
    3. Click **Copy Site ID**.
    4. You can also copy it using the **Copy Site ID** button on the Tableau site’s Connected App settings page.
6. Click **Connect**.
7. Select the Published Data Source (PDS) you want to use, then click **Next**.
    
    The New Semantic Model screen opens.
8. Select a Data Space.
9. Enter a name for the semantic model.
10. Optionally, add a description.
11. Click **Create**.

Your semantic model is now connected to the selected PDS.

In the connected model, you’ll see the fields inherited from the PDS, including their names and data types. While you cannot modify the original PDS structure, you can enrich the model in the Semantic Model Builder by adding calculated fields, defining metrics, and providing descriptions and Business Context.

Once published, the model can be consumed in Tableau Next, allowing you to explore and analyze your data without recreating definitions or duplicating metadata.

Rows returned from Tableau are billed according to the number of processed rows in Data 360. The data queries are federated and, while processed through Data 360, don't create any data objects in Data 360.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23bc3b8ba393fdd4567aa3c314826383cb40fcd7f75185095a46c4411f88b1dd
title: Create a Semantic Model from a Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_data_models_create_from_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d14f8e96fd365356a3279e2334b2ca46b1794c6f112f2efa3479b61532df50ac
description: To create consistent semantic models, use a data kit. A data kit includes all the semantic definitions, such as the data objects, their relationships, parameters, calculated fields, and metrics. However, a data kit doesn’t include dependencies like data streams and calculated insights.
products:
  - Data 360
release: "264"
---
# Create a Semantic Model from a Data Kit

To create consistent semantic models, use a data kit. A data kit includes all the semantic definitions, such as the data objects, their relationships, parameters, calculated fields, and metrics. However, a data kit doesn’t include dependencies like data streams and calculated insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d15530e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15530e63 ">To create a semantic model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15530e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
              <p>AND</p>
              <p style="margin-bottom:0;">Semantic Models object</p>
            </td>

          </tr>
        </tbody>
      </table>

To learn more about data kits in Data 360, see [Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm&type=5&language=en_US). You can also create a data kit from a semantic model using the standard Salesforce packaging. See [Create a Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_bundle_package_kits.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note Before deploying a data kit, ensure that every data object it references is available in the target data space or organization.

1. In Data Cloud, on the Semantic Layer tab, click **New Model**.
2. Select **Create from Data Kit** and then click **Next**.
    
    The available data kits are listed.
    
    ![Create from Data Kit in in the New Semantic Model screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/sl_new_model_create_from-kit_1.png)
3. Select the data kit that includes the semantic model that you want to use.
4. Select the semantic model, and click **Next**.
5. Select the data space for the semantic model, and enter an optional description.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)
    
    Note A model can have only one data space. See [How to Manage Data Spaces in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&type=5&language=en_US).
6. By default, the model name and API name are derived from the original semantic model. Changing the API name can break definitions and cause inconsistency with newer versions. If you are certain that you want to change the API name, select **Override API Name**.
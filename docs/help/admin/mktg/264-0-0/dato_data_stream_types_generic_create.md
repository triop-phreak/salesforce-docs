---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c254c8dd4b3f8b759b3a93dcfae49ba2455c7f2ce57ae4a7d066b818ff9614aa
title: Create a Generic Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_generic_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_generic_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dfd3564ea4a7d2db1628f63c56460a05fb29ecd0be4b696253d65b8f680c938
description: Create a generic data stream when you must upload data that doesn’t comply with any of the existing Marketing Cloud Intelligence data models. For example, create a generic data stream if you have survey data that you want to visualize but it doesn’t fit into any of the preset data stream types.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Generic Data Stream

Create a generic data stream when you must upload data that doesn’t comply with any of the existing Marketing Cloud Intelligence data models. For example, create a generic data stream if you have survey data that you want to visualize but it doesn’t fit into any of the preset data stream types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42812e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42812e38 ">To create a generic data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42812e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. On the **Connect & Mix** tab, click **Data Streams**. You can apply a generic data stream type to a new data stream or an existing one. If you haven’t created a data stream yet, refer to [Create Data Streams](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams.htm&release=264.0.0&type=5 "Whenever you upload data, data streams are created. These data streams can be referenced throughout the Marketing Cloud Intelligence platform, for example in pivot tables, reports, and dashboards. There are several methods available for creating data streams in Marketing Cloud Intelligence. You can use an API connector to connect via API, TotalConnect to upload external files, LiteConnect if you have data from a single source, or even Granular Data Centers if you have granular data. You can choose which method is best for you.").
2. Go to the mapping of a TotalConnect/API Custom data stream, and click **Switch Data Stream** type.
3. To create a new generic data stream, click the blue plus icon.
    
    ![Create generic data type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_streams_generic_change_type.png)
4. Enter a name and description, and then click **Create**. The new generic data stream type appears in the Data Stream Type list.
    
    ![Creating a generic data stream](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_streams_generic_create.png)
5. To share the generic data stream type with other accounts or workspaces, click **Share**.
6. Select the accounts that you want to share with, and then click **Save**.
    
    Additional information:
    
    The generic data stream type is automatically shared with the workspaces that are shared with the data stream template.
    
    When making a data stream template visible on the account level, the generic data stream type must be shared manually with all the workspaces in the account. It’s best to share the generic data stream type first, and then make it visible on the account level.
    
    Generic data stream types include unique dimensions and measurements not originally available in the Marketing Cloud Intelligence system. For these dimensions to appear in the executive workspace, the data stream type must be shared with the executive workspace.
7. To apply the generic data stream type to your data stream, click the generic type, and then click **Continue**.
8. Map the dimensions and measurements.
9. To change the display name, click **Model Field Properties**.
    
    Unlike data-specific stream types, with generic data stream types, the default display name for dimensions and measurements is also generic. To avoid confusion later and correlate with the source data, it’s advised that you change the display name when mapping.
10. Save your work.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b15864e202f1f7b8b3423cf28e757733d46463ed054e85e9ce1c5132fb48db8
title: Apply a Data Stream Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_templates_apply.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_templates_apply.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85b5cc3a6c0585b1769d4c884917fb5fa4c769e97944485d6dd9d686a6dac297
description: Apply data stream templates to create a data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Apply a Data Stream Template

Apply data stream templates to create a data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54631e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54631e38 ">To apply a data stream template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54631e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the **Connect & Mix** tab, select **Data Streams** and then **Data Stream List**.
2. Click **Create New**, and then click **TotalConnect**.
3. Click **Use Template**, and select the template you want to use.
    
    ![data\_stream\_use\_template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_use_template.png)
4. You can either upload your source file or continue without one:
    1. To upload a file, click **Browse** or drag your file. You can preview your source file, then continue to the mapping stage and advanced settings. The mapping and settings are based on your template. You can edit if needed.
    2. If you decide to upload your file at a later time, move to the mapping stage. You can map your source fields to the Marketing Cloud Intelligence data fields. You can upload your data at any time.
        
        Since you didn’t upload data initially, the first file you upload to the data stream serves as the data stream’s source file.
5. Continue setting up your data stream as required.

#### See Also

- [Create Data Streams in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams.htm&release=264.0.0&type=5 "Whenever you upload data, data streams are created. These data streams can be referenced throughout the Marketing Cloud Intelligence platform, for example in pivot tables, reports, and dashboards. There are several methods available for creating data streams in Marketing Cloud Intelligence. You can use an API connector to connect via API, TotalConnect to upload external files, LiteConnect if you have data from a single source, or even Granular Data Centers if you have granular data. You can choose which method is best for you.")
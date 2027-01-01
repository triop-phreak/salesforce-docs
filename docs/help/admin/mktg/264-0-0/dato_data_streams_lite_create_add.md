---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d137ab0d98cbb80b04b1df57ff99c27adb7611e03b069f9497a05affff3dec07
title: Add Fields to a LiteConnect Data Stream in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_lite_create_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_lite_create_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0cc62c0bd4da95c2e4f09f33674b1eb0c6083aef259ca8a617dec069a1847b8
description: You can add fields that don’t exist in the source data. Define the new fields by either applying code that is based on the existing columns or creating a new value.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Add Fields to a LiteConnect Data Stream in Marketing Cloud Intelligence

You can add fields that don’t exist in the source data. Define the new fields by either applying code that is based on the existing columns or creating a new value.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57918e38">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57918e38 ">To add fields to a LiteConnect data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57918e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the **Connect & Mix** tab, select **Data Streams**, and then **Data Streams List**.
2. Select a LiteConnect data stream.
3. To add a column, click **Add Field.**
4. Select the type of field: dimension or measurement. The **Formula Editor** appears.
    
    ![Formula Editor panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_lite_formula.png)
    
    1. Enter a name. (1)
    2. Enter the formula. You can type your formula manually or select one from the available functions or fields.(2)
    3. Functions/Fields — Select a function or field from the list. These types are available (3).
        - Functions – A list of available functions that can be implemented on dimensions, and measurements.
        - Input – A list of all fields from the source file that were uploaded to the data stream.
        - Datorama – (Marketing Cloud Intelligence) A list of available data fields in the "transformed" file currently being manipulated by a data stream. The values are affected by formula manipulation (like you see in the data preview).
    4. Additional Options – These options are also available (4)
        - **Auto Format Code** – Formats your code into the standard structure.
            
            _Before Auto Format:_
            
            ![show formula before auto format](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_mapping_before_af.png)
            
            _After Auto Format_
            
            ![shows formula editor after auto format](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_mapping_after_af.png)
        - **Comment Out** — Allows you to mark a comment in the code for the formula. This code is processed, even if it has dimensions or measurements.
        - **Ucomment** — Allows you to remove the comment from the code.
        - **Validate Syntax** — Ensures that your syntax is free of errors.
        - **Evaluate** — Runs the code on manually entered values.
5. Save your work.
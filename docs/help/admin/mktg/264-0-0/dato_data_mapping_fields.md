---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4588c9f357e62ddb1a4119fa4d1c42e8447bbaa4d4f58ef958c33c63daef8052
title: Map a Source Field to a Marketing Cloud Intelligence Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_mapping_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_mapping_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1db10ada9c904763cfcf19a1a19e396a6e8df9bfaa02e81749c3964f2234ff86
description: Map source fields to Marketing Cloud Intelligence fields to connect the data and create a match between your source data and Marketing Cloud Intelligence.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Map a Source Field to a Marketing Cloud Intelligence Field

Map source fields to Marketing Cloud Intelligence fields to connect the data and create a match between your source data and Marketing Cloud Intelligence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16301e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16301e38 ">To map source fields to Marketing Cloud Intelligence fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16301e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the **Connect & Mix** tab.
2. Expand **Data Streams**, and then expand **Data Streams List**.
3. Create a data stream or edit an existing one.
4. At the bottom of the Data Stream page, click **Map to Model**.
5. To see which fields haven’t been mapped, click **Unmapped**.
    
    ![showing fields that haven't been mapped](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_mapping_unmapped.png)
6. Click an unmapped field, and then click the Marketing Cloud Intelligence field that you want to map it to.
7. Click **Apply**.
8. To unmap a field, click **Mapped**, hover over the mapped field, and then click **Unmap**. After the field is unmapped, it appears in the External Data list as unmapped.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b87a5a41142f5956b19b15809368ae5dc9058e5a4779c1a72bf7c78cd0639ee
title: Apply Data Transformer in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_tc_transformers_data_apply.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_transformers_data_apply.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9572f50a46ea637544dc1d26794e9adae99196a21da1e2a80f42d8463bbd832a
description: Select the data transformer checkbox to manipulate actual data contained in the files you upload.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Apply Data Transformer in Marketing Cloud Intelligence

Select the data transformer checkbox to manipulate actual data contained in the files you upload.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35213e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35213e38 ">To apply transformers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35213e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

Such as transforming currency data to include a zero before the decimal point. For example: .5 (½) appears as 5 and is calculated as a whole number instead of 0.5. The Data transformer adds the necessary zeros to currency data.

1. On the **Connect & Mix** tab, expand **Data Streams**, and then expand **Data Streams List**.
2. Create a data stream, or edit an existing one.
3. In the **Preview Source** screen, click **Edit Transformers**.
4. In the **Add Transformers** section, next to **Data**, click the plus icon.
5. Select the checkbox and click **Done**.
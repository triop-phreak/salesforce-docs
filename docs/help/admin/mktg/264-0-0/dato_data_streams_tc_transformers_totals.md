---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 255abc343444060ffca2d65fcaaedfbe59a1884840d91bc1076acf9a4e47e1c5
title: Total Rows Transformers in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_tc_transformers_totals.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_tc_transformers_totals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ac4bf93320c5735472afc5fe793a0cf865566abef916319a71b1d62cf81f3ef
description: Use the total rows transformer when you want to change the default behavior of Marketing Cloud Intelligence to strip out “totals” rows from all files. For example, if a file has non-additive measurements, and you want only the totals row mapped, use this transformer.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Total Rows Transformers in Marketing Cloud Intelligence

Use the total rows transformer when you want to change the default behavior of Marketing Cloud Intelligence to strip out “totals” rows from all files. For example, if a file has non-additive measurements, and you want only the totals row mapped, use this transformer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41037e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41037e38 ">To apply transformers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41037e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the **Connect & Mix** tab, select **Data Streams**, and then **Data Streams List**.
2. Create a data stream, or edit an existing one.
3. In the **Preview Source** screen, click **Edit Transformers**. File transformers are added by default.
4. In the **Transformers in Use** section, next to the **Total Rows** transformer, click **Edit**.
5. If you don’t want to upload the total rows from the file to the platform, select the **Remove Total Rows** checkbox. This option is selected by default because total rows usually cause the file process to fail.
6. Click **Done**.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12980c839b9b0fd7d2342d2f39b19b72e209589306aacdb5891f388b75568ded
title: Change the Data Stream Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_mapping_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_mapping_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bf1967cfcbf77fa257379915e6b9779fc59da4f7fcbd627f7c0fd468485c4ca
description: All data in Marketing Cloud Intelligence is categorized using data steam types. A data stream type is assigned automatically when data is uploaded. For example, if the data includes advertising data, such as clicks, impressions, and campaigns, Marketing Cloud Intelligence applies the Ads data stream type. You can change the data stream type if it isn’t correct, or use a different type.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Change the Data Stream Type

All data in Marketing Cloud Intelligence is categorized using data steam types. A data stream type is assigned automatically when data is uploaded. For example, if the data includes advertising data, such as clicks, impressions, and campaigns, Marketing Cloud Intelligence applies the Ads data stream type. You can change the data stream type if it isn’t correct, or use a different type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99914e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99914e38 ">To change the data stream type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99914e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the **Connect & Mix** tab.
2. Expand **Data Streams**, and then expand **Data Streams List**.
3. Create a data stream or edit an existing one.
4. At the bottom of the Data Stream page, click **Map to Model**.
5. On the right side, click **Switch Data Stream Type**. A list of the Marketing Cloud Intelligence supported data stream types appears.
6. To view available entities and relationships between them, click a data stream type. You can also see a match score between your data source fields and the Marketing Cloud Intelligence fields that are available in the data stream type. (This option isn’t available for most API data streams.)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d60babd6cb688b04a67aeef423cc0ccc37e04fbca69ba5a86b5323c9b59a03d
title: Delete Data from a Granular Data Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_lakes_deleting_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_deleting_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b53be4af26c71d7abeacfbad19490ab8c37434a44f45c0a89831d4e81674183
description: You can either remove data from the database or delink specific values within a Granular Data Center.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Delete Data from a Granular Data Center

You can either remove data from the database or delink specific values within a Granular Data Center.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66490e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66490e38 ">To delete data from a Granular Data Center: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66490e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the **Connect & Mix** tab, select **Granular Data Center**, and then **Delete Data**.
2. To delete data, define the rules for deletion, and then select **Delete Row**. For example, delete every row in the profile table that contains the value dato@datorama.com in the email column.
3. To delink data, define the rules for deletion, and then select **Delink Row**. For example, in the profile table, replace the First and Last name values with Anonymous for every row that contains dato@datorama.com’ in the email column.
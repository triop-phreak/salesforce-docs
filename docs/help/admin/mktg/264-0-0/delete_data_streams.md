---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8a204dac44ee64126f5d1e5ce0f452278497093d9fc5c16913197b108969278
title: Delete Data from Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/delete_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.delete_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6978038dc22aa4e2c385391821c1a67ab9ba48f43a3a6c5afa32417ce1f92030
description: When you delete data from a data stream in your workspace within the Delete Data tab, only the measurements are deleted. The dimension values associated with the deleted data aren’t deleted nor are the classification data, dimension-only data, CRM entities, and overarching entities. To delete all data from a data stream, remove the data stream from the Data Stream List.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Delete Data from Data Streams

When you delete data from a data stream in your workspace within the Delete Data tab, only the measurements are deleted. The dimension values associated with the deleted data aren’t deleted nor are the classification data, dimension-only data, CRM entities, and overarching entities. To delete all data from a data stream, remove the data stream from the Data Stream List.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d42563e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d42563e38 ">To delete data: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42563e38 ">Admins with Allow Delete Data permissions</td>

          </tr>
        </tbody>
      </table>

In order to delete data, you must first enable the Allow Delete Data permission in the user’s settings. All Admins who have manage user permissions can enable delete data for all admin users in their account.

1. On the Connect & Mix tab, under Data Streams, click **Delete Data**.
2. To delete specific data streams click **Selected data streams** and select the data streams from the dropdown or select **All data streams**
3. Select the date range that you want to delete data from.
4. Click **Delete Selected Data**.
5. (Optional) Users can delete any unused dimension values and orphan keys that aren’t deleted when you delete data.
    1. On the Connect & Mix tab, select **Dimension Explorer**.
    2. Select the entity that you want to delete dimensions or orphan keys from, and click **Show Orphan Keys**.
    3. Click **Delete**.
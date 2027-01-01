---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5b71c04cdea9da1c187b7c7ae344660189d2d3a337162af6cf78b144d2ad0a4
title: Delete an Unstructured Data Lake Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_unstructured_data_udlo_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_udlo_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8eb55b225c6771fd665cfebc140c55f77a4604c25512d23ad94bdb82c1f9451
description: You can delete unstructured data lake objects (UDLOs) at any time.
products:
  - Data 360
release: "264"
---
# Delete an Unstructured Data Lake Object

You can delete unstructured data lake objects (UDLOs) at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d89737e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89737e63 ">To delete a UDLO</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89737e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

If a UDMO mapped to the UDLO has a search index configuration, you must first delete the search index before you can delete the UDMO and any mappings to it.

## Delete a UDLO Without a Search Index

Use these steps to delete a UDLO for which you haven’t created a search index.

1. From App Launcher, select **Data Cloud**.
2. Click **Data Lake Objects**, select the UDLO that you want to delete, and click **Delete**.
3. When prompted, review any dependencies, and click **Delete**.

## Delete a UDLO With a Search Index

Use these steps to delete a UDLO if you have created a search index from it.

1. [Delete the retrievers](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_version_edit.htm&release=264.0.0&type=5 "Edit retriever versions in AI Models (formerly Einstein Studio) to create versions for testing different configurations and responses within a prompt. You can edit only custom individual retrievers. If no prompt templates depend on a retriever, you can delete it.") associated with the search index.
2. [Delete the search index](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_delete_index_config.htm&release=264.0.0&type=5 "You can delete Data 360 search index configurations from the list view and the object record view.").
3. Delete the data model object (DMO).
4. Click **Data Lake Objects**, select the UDLO that you want to delete, and click **Delete**.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 643fcebb8c6a8236f0d231756d4249ace7d5692197ff3efed79204cfc50078eb
title: Delete Search Index Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_search_index_delete_index_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_delete_index_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 814eb0d543cbf52ae2a5526f014d15f59fbf6207609f90234b95346629609de3
description: You can delete Data 360 search index configurations from the list view and the object record view.
products:
  - Data 360
release: "264"
---
# Delete Search Index Configurations

You can delete Data 360 search index configurations from the list view and the object record view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d206718e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206718e49 ">To delete a search index configuration:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206718e49 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>
          </tr>
        </tbody>
      </table>

If you delete a search index configuration, you can no longer use the associated index DMO for vector search.

You can’t delete a search index configuration if any retrievers reference it. You must first delete all dependent retrievers in AI Models (formerly Einstein Studio), and then delete the search index configuration.

## Delete from List View

1. From App Launcher, select **Data Cloud**.
2. Click **Search Index**, click the drop-down arrow for the configuration that you want to delete, and select **Delete**.
3. Review any dependencies for the configuration, and click **Delete.**

## Delete from Object View

1. From App Launcher, select **Data Cloud**.
2. Click **Search Index**, and from the list view, select the configuration that you want to delete.
3. From the object view, click **Delete**.
4. Review any dependencies for the configuration, and click **Delete**.
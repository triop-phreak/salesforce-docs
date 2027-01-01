---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab09dcb2174565b0729e3fe9fe62fd06a76bc39169e00cccc8825d185e7d5e65
title: Edit Search Index Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_search_index_edit_search_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_edit_search_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd7e02ca621db5bb31215d649a4aa63fad13d683858d2c6ef46c009642718454
description: If needed, you can edit Data 360 search index configurations to add fields or file extensions for chunking. You can view but not modify other existing settings.
products:
  - Data 360
release: "264"
---
# Edit Search Index Configurations

If needed, you can edit Data 360 search index configurations to add fields or file extensions for chunking. You can view but not modify other existing settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d138462e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138462e61 ">To edit a search index configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138462e61 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, select **Data Cloud**.
2. Click **Search Index** > **Edit**.
3. From the Guided Setup navigation, click **Chunking**.
    - To add a file extension to a search index created from an unstructured data model object, click **Add File Extension**.
    - To add fields to a search index created from a data model object, click **Manage Fields** and then select one or more fields as needed.
4. From the Guided Setup navigation, click **Review and Build**, and then click **Save**.
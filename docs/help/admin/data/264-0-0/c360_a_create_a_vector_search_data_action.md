---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b96a753ee21f8f82a4dfaa13be721f42b702c8097ebe29619182c38b02fb972
title: Create a Vector Search Data Action in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_vector_search_data_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_vector_search_data_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d38b223944b16c8b05098ec496b6230d2fe970385b16e8018f3b31b29e2fb7e6
description: Create a vector search data action to act on the unstructured data in near real time and send an alert or an event.
products:
  - Data 360
release: "264"
---
# Create a Vector Search Data Action in Data 360

Create a vector search data action to act on the unstructured data in near real time and send an alert or an event.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d35580e59">User Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35580e59 ">To create a vector search data action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35580e59 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, on the Data Actions tab, click **New**.
2. Choose Vector Search Data Action and click **Next**.
3. Select a Webhook or Salesforce Platform Event data action target, and click **Next**.
4. Select a data space.
5. Select a search index. Search index of vector search type is available for selection.
6. Configure search parameters, and click **Next**.
    
    - Search context: The search text that returns the relevant results.
    - Results Limit: The number of top results to return from the search. Enter a number between 0 and 10.
    - Score Threshold: The threshold similarity score for vector search. Enter a decimal number between 0 and 1.
7. Enter the action name. The Action API Name field is auto-filled.
8. Click **Save and Publish**.
    
    You can view your data action on the record home page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note If you are bringing data through Agentforce data library, you need to rebuild the search index to trigger the vector search data action.

#### See Also

- [_Salesforce Help_: Create a Vector Search Index with Advanced Setup](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c47264fbcfbe15d4036d83264fa6603730dbf895a1644be04ed88d4c98ada5a
title: Disable an Object Search Index
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_disable_object_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_disable_object_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10b49f77f7b6837ec812bc69e4e4c07965c0cdb044c47e9062758b8a0e73d0d0
description: Disable indexing for an object to stop making its data searchable and stop index credit consumption for that object.
products:
  - Cross Cloud
release: "264"
---
# Disable an Object Search Index

Disable indexing for an object to stop making its data searchable and stop index credit consumption for that object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Einstein Search in Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4809e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4809e54 ">To use Search Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4809e54 ">Customize Application AND View Setup</td>

          </tr>
        </tbody>
      </table>

When you disable an object’s search index, the associated data becomes unsearchable across Salesforce searches, and indexing that object stops consuming credits. Users can still access the object from list views, record pages, reports, SOQL queries, and APIs. Flows and integrations that pull directly from the object are unaffected.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note This setting applies only to DMOs. Standard CRM objects are controlled by Salesforce and can’t be disabled from Search Manager. Custom objects with **Make Searchable** unchecked in Object Manager don’t appear in Search Manager.

1. From Setup, open the main menu.
2. In the Quick Find box, enter Search Manager.
3. Select **Search Manager**, then select **Search Setup**.
4. Navigate to **Configure Search Metadata**.
5. Locate the index in the list.
6. Turn off the **Searchable** toggle.
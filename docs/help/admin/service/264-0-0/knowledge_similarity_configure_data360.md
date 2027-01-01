---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c9b53c44357b3e64c6f9a3e7e646b9e1731c3059fb5d798c76f98b409d97679
title: Set Up Agentforce Data Library for Knowledge Similarity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_similarity_configure_data360.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_similarity_configure_data360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e53aaae4baabba44cc4cf632bebf760b0bf6bf0dc0ab62b9403aa37f2facf69
description: Check you’ve met all the prerequisites. Then, set up the Agentforce Data Library in Data 360.
products:
  - Service Cloud
release: "264"
---
# Set Up Agentforce Data Library for Knowledge Similarity

Check you’ve met all the prerequisites. Then, set up the Agentforce Data Library in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129017e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129017e58 ">To set up Agentforce Data Library:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129017e58 ">Data Cloud Architect AND <a href="https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&amp;language=en_US&amp;type=5" target="_blank">System Administrator</a> permissions</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Data libraries consume Data 360 credits. To understand how charges are applied to your account, see [Flex Credits Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&type=5&language=en_US).

Knowledge Similarity supports Agentforce Data Library based on direct Knowledge or custom retrievers that use Knowledge as their source.

To set up an Agentforce Data Library for Knowledge Similarity, go to Agentforce Data Library Setup. See [Setting Up Data Libraries](https://help.salesforce.com/s/articleView?id=ai.data_library_setup.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note For accurate matches, ground Knowledge Similarity on a data library with an [enriched search index](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_enriched_index.htm&type=5&language=en_US).
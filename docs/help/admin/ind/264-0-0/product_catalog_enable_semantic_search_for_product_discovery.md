---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2baa3677806e46abe099590732ac6632287944fdd515777bfb98f8275e6dc581
title: Enable Semantic Search for Product Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_enable_semantic_search_for_product_discovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_enable_semantic_search_for_product_discovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e73007ece5a7a246b6142dd491c78afab1ef28c55ac766b9fb1dd3b6da064c0b
description: Enable Einstein semantic search in Product Discovery to interpret search intent and surface relevant results based on synonyms, variations, and attributes.
products:
  - Revenue Cloud
release: "264"
---
# Enable Semantic Search for Product Discovery

Enable Einstein semantic search in Product Discovery to interpret search intent and surface relevant results based on synonyms, variations, and attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133672e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133672e62 ">To enable semantic search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133672e62 ">
              <p>Manage Product Index and Search</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Product
                Catalog</p>
            </td>

          </tr>
        </tbody>
      </table>

Semantic search works across product names, descriptions, categories, and up to 12 additional searchable fields that you can configure in Index and Search Configuration.

1. In Setup, find and select **Product Discovery Settings**.
2. Make sure [Use Indexed Data for Product Listing and Search](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_search_options.htm&type=5&language=en_US) is enabled.
3. Turn on Semantic Search and click **Create Full Index.**
4. [Create dynamic product attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_attributes.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Semantic search includes product names, descriptions, categories, and up to 12 additional searchable fields that you configure in [Index and Search Configuration](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_search_options.htm&type=5&language=en_US).
5. [Rebuild your product index](https://help.salesforce.com/s/articleView?id=ind.product_catalog_index_the_product_catalog.htm&type=5&language=en_US).
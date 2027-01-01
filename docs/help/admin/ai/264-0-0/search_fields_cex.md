---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a72f552e1d4c7734117d248ad3b2e9076c8916a5b3f35c32e95068371ee4d94d
title: Searchable Fields by Object in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_fields_cex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_fields_cex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f9f13306ae830dd2a1d091cbcfa83eb3c17ac8c099ddd4b57fa94e3cae400ef
description: "Your search results for a particular object depend on two factors: the type of search and the searchable fields for that object. Salesforce Classic has several search types—sidebar, advanced, global, and lookup.— Each type searches a unique set of fields for each object. Learn which search types and searchable fields are available for a given object."
products:
  - Cross Cloud
release: "264"
---
# Searchable Fields by Object in Salesforce Classic

Your search results for a particular object depend on two factors: the type of search and the searchable fields for that object. Salesforce Classic has several search types—sidebar, advanced, global, and lookup.— Each type searches a unique set of fields for each object. Learn which search types and searchable fields are available for a given object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The types of records you can search vary according to the edition you have.</td></tr></tbody></table>

A few limitations about searchable fields:

- You can't search encrypted, formula, or lookup fields or fields hidden by Field Level Security.
- By default, enhanced lookups query a limited set of fields, primarily Name fields for each object. If available in the enhanced lookup search dialog, select **All Fields** and enter other search terms unique to the record, to search through all searchable fields.
- To find the right opportunity, search for the opportunity name plus the account name. For example, enter the phrase 20 widgets Acme and search returns 20 Widgets for the related Acme account.

This table shows the types of search supported for each object. Not all fields are searchable, so follow the links to see the list of searchable fields for each object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note Looking for the Lightning Experience version? [Search Manager](https://help.salesforce.com/s/articleView?id=ai.search_find_objects_fields.htm&type=5&language=en_US) shows you a list of all available searchable fields in your org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34449e104">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34449e107">Sidebar Search</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34449e110">Advanced Search</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34449e113">Standard Lookup Search</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34449e116">Enhanced Lookup Search</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34449e120">Global Search</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_account_brand.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Account Brand Salesforce Classic include various standard and custom fields that are relevant to the account brand. These fields can depend on an organization's configuration and customization.">Account
                Brand</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_account_relationship.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Account Relationship Salesforce Classic include various standard and custom fields that are relevant to account relationship. These fields can depend on an organization's configuration and customization.">Account
                Relationship</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_activities.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Activities Salesforce Classic include various standard and custom fields that are relevant to Activities. These fields can depend on an organization's configuration and customization.">Activities (Events and
                Tasks)</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_address.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Address Salesforce Classic include various standard and custom fields that are relevant to the address object. These fields can depend on an organization's configuration and customization.">Address</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_asset.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Asset Salesforce Classic include various standard and custom fields that are relevant to the asset object. These fields can depend on an organization's configuration and customization.">Asset</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_asset_relationship.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Asset Relationship Salesforce Classic include various standard and custom fields that are relevant to the asset relationship object. These fields can depend on an organization's configuration and customization.">Asset Relationship</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_asset_warranty.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Asset Warranty Salesforce Classic include various standard and custom fields that are relevant to the asset warranty. These fields can depend on an organization's configuration and customization.">Asset Warranty</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_attachment.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Attachment Salesforce Classic include various standard fields that are relevant to the attachment. These fields can depend on an organization's configuration and customization.">Attachment</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_authorization_form.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Authorization Form Salesforce Classic include various standard and custom fields that are relevant to the authorization form. These fields can depend on an organization's configuration and customization.">Authorization
                Form</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_authorization_form_consent.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Authorization Form Consent Salesforce Classic include various standard and custom fields that are relevant to authorization form consent. These fields can depend on an organization's configuration and customization.">Authorization Form
                Consent</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_authorization_form_data_use.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Authorization Form Data Use Salesforce Classic include various standard and custom fields that are relevant to authorization form data use. These fields can depend on an organization's configuration and customization.">Authorization Form
                Data Use</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_authorization_form_text.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Authorization Form Text Salesforce Classic include various standard and custom fields that are relevant to authorization form text. These fields can depend on an organization's configuration and customization.">Authorization Form
                Text</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_award.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Award Salesforce Classic include various standard and custom fields that are relevant to the award. These fields can depend on an organization's configuration and customization.">Award</a>

            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_business_accounts.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Business Account Salesforce Classic include various standard and custom fields that are relevant to the business account. These fields can depend on an organization's configuration and customization.">Business Account</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_business_brand.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Business Brand Salesforce Classic include various standard and custom fields that are relevant to the business brand. These fields can depend on an organization's configuration and customization.">Business Brand</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_campaign.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Campaign Salesforce Classic include various standard and custom fields that are relevant to the campaign. These fields can depend on an organization's configuration and customization.">Campaign</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_case.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Case Salesforce Classic include various standard and custom fields that are relevant to the case. These fields can depend on an organization's configuration and customization.">Case</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_care_metric_target.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Care Metric Target Salesforce Classic include various standard and custom fields that are relevant to the care metric target. These fields can depend on an organization's configuration and customization.">Care Metric Target</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_care_pgm_prov_healthcare_provider.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Care Pgm Prov Healthcare Provider Salesforce Classic include various standard and custom fields that are relevant to the care pgm prov healthcare provider. These fields can depend on an organization's configuration and customization.">Care Pgm Prov Healthcare
                Provider</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_care_program_enrollment_card.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Care Program Enrollment Card Salesforce Classic include various standard fields that are relevant to the care program enrollment card. These fields can depend on an organization's configuration and customization.">Care Program Enrollment
                Card</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_care_program_provider.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Care Program Provider Salesforce Classic include various standard fields that are relevant to the care program provider. These fields can depend on an organization's configuration and customization.">Care Program
                Provider</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_care_provider_adverse_action.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Care Provider Adverse Action Salesforce Classic include various standard fields that are relevant to the care provider adverse action. These fields can depend on an organization's configuration and customization.">Care Provider Adverse
                Action</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_care_registered_device.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Care Registered Device Salesforce Classic include various standard and custom fields that are relevant to the care registered device. These fields can depend on an organization's configuration and customization.">Care Registered
                Device</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_channel_program.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Channel Program Salesforce Classic include various standard and custom fields that are relevant to the channel program. These fields can depend on an organization's configuration and customization.">Channel
                Program</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_channel_program_level.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Channel Program Level Salesforce Classic include various standard and custom fields that are relevant to the channel program level. These fields can depend on an organization's configuration and customization.">Channel Program
                Level</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_chatter_feed.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Chatter Feed Salesforce Classic include various standard fields that are relevant to the chatter feed. These fields can depend on an organization's configuration and customization.">Chatter Feed</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_chatter_group.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Chatter Group Salesforce Classic include various standard fields that are relevant to the chatter group. These fields can depend on an organization's configuration and customization.">Chatter Group</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_coaching.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Coaching Salesforce Classic include various standard and custom fields that are relevant to coaching. These fields can depend on an organization's configuration and customization.">Coaching</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_code_set.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Code Set Salesforce Classic include various standard and custom fields that are relevant to the code set. These fields can depend on an organization's configuration and customization.">Code Set</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_community.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Community Salesforce Classic include a standard field that is relevant to the community. This field can depend on an organization's configuration and customization.">Community</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_comm_subscription.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Comm Subscription Salesforce Classic include various standard and custom fields that are relevant to the comm subscription. These fields can depend on an organization's configuration and customization.">Comm Subscription</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_comm_subscription_channel_type.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Comm Subscription Channel Type Salesforce Classic include various standard and custom fields that are relevant to the comm subscription channel type. These fields can depend on an organization's configuration and customization.">Comm Subscription Channel
                Type</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_comm_subscription_consent.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Comm Subscription Consent Salesforce Classic include various standard and custom fields that are relevant to the comm subscription consent. These fields can depend on an organization's configuration and customization.">Comm Subscription
                Consent</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_comm_subscription_timing.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Comm Subscription Timing Salesforce Classic include various standard and custom fields that are relevant to the comm subscription timing. These fields can depend on an organization's configuration and customization.">Comm Subscription
                Timing</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_contact.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Contact Salesforce Classic include various standard and custom fields that are relevant to the contact. These fields can depend on an organization's configuration and customization.">Contact</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_contact_point_type_consent.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Contact Point Type Consent Salesforce Classic include various standard and custom fields that are relevant to the contact point type consent. These fields can depend on an organization's configuration and customization.">Contact Point Type
                Consent</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_content.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Salesforce CRM Content Salesforce Classic include various standard and custom fields that are relevant to the Salesforce CRM content. These fields can depend on an organization's configuration and customization.">Salesforce CRM Content</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_contract.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Contract Salesforce Classic include various standard and custom fields that are relevant to the contract. These fields can depend on an organization's configuration and customization.">Contract</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_contract_line_item.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Contract Line Item Salesforce Classic include various standard fields that are relevant to the contract line item. These fields can depend on an organization's configuration and customization.">Contract Line Item</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_credit_memo_inv_application.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Credit Memo Inv Application Salesforce Classic include various standard and custom fields that are relevant to the credit memo inv application. These fields can depend on an organization's configuration and customization.">Credit Memo Inv
                Application</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_customer.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Customer Salesforce Classic include various standard and custom fields that are relevant to the customer. These fields can depend on an organization's configuration and customization.">Customer</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_custom_object.htm&amp;release=264.0.0&amp;type=5" title="A custom object that’s associated with a custom tab is searchable by default, even if users don’t add the tab for display. By default, search is disabled for new custom objects. Admins enable Allow Search when setting up new custom objects.">Custom Object</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_db_company.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for D&amp;B Company in Salesforce Classic and Data.com Prospector licenses. This includes sidebar, advanced, and global search, as well as fields such as D-U-N-S number, URL, and telephone number. Access to D&amp;B Company records requires Data.com Prospector or Data.com Clean.">D&amp;B Company</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_data_use_legal_basis.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Data Use Legal Basis Salesforce Classic include various standard and custom fields that are relevant to the data use legal basis. These fields can depend on an organization's configuration and customization.">Data Use Legal
                Basis</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_data_use_purpose.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Data Use Purpose Salesforce Classic include various standard and custom fields that are relevant to the data use purpose. These fields can depend on an organization's configuration and customization.">Data Use Purpose</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_discussion.htm&amp;release=264.0.0&amp;type=5" title="Discussions support only standard lookup searches.">Discussion</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_document.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Document Salesforce Classic include various standard and custom fields that are relevant to the document. These fields can depend on an organization's configuration and customization.">Document</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_email_message.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Email Message Salesforce Classic include various standard and custom fields that are relevant to the email message. These fields can depend on an organization's configuration and customization.">Email
                Message</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_engagement_channel_type.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Engagement Channel Type Salesforce Classic include various standard and custom fields that are relevant to the engagement channel type. These fields can depend on an organization's configuration and customization.">Engagement Channel
                Type</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_entitlement.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Entitlement Salesforce Classic include various standard and custom fields that are relevant to the entitlement. These fields can depend on an organization's configuration and customization.">Entitlement</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_expense.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Expense Salesforce Classic include various standard and custom fields that are relevant to the expense. These fields can depend on an organization's configuration and customization.">Expense</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_expense_report.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Expense Report Salesforce Classic include various standard and custom fields that are relevant to the expense report. These fields can depend on an organization's configuration and customization.">Expense Report</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_expense_report_entry.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Expense Report Entry Salesforce Classic include various standard and custom fields that are relevant to the expense report entry. These fields can depend on an organization's configuration and customization.">Expense Report
                Entry</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_external_object.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for External Object Salesforce Classic include a custom field that is relevant to the external object. This field can depend on an organization's configuration and customization.">External Object</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_feed_comment.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Feed Comment Salesforce Classic include various custom fields that are relevant to the feed comment. These fields can depend on an organization's configuration and customization.">Feed Comment</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_feed_post.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Feed Post Salesforce Classic include various custom fields that are relevant to the feed post. These fields can depend on an organization's configuration and customization.">Feed Post</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_file.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for File Salesforce Classic include various standard and custom fields that are relevant to the file. These fields can depend on an organization's configuration and customization.">File</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_goal.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Goal Salesforce Classic include various standard and custom fields that are relevant to the goal. These fields can depend on an organization's configuration and customization.">Goal</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_gtwy_prov_payment_method_type.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Gtwy Prov Payment Method Type Salesforce Classic include various standard and custom fields that are relevant to the gtwy prov payment method type. These fields can depend on an organization's configuration and customization.">Gtwy Prov Payment Method
                Type</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_idea.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Idea Salesforce Classic include various standard fields that are relevant to the idea. These fields can depend on an organization's configuration and customization.">Idea</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_individual.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Individual Salesforce Classic include various standard and custom fields that are relevant to the individual. These fields can depend on an organization's configuration and customization.">Individual</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_article.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Knowledge Article Salesforce Classic include various standard and custom fields that are relevant to the knowledge article. These fields can depend on an organization's configuration and customization. Sidebar search and advanced search aren’t designed to find articles. To find an article, use global search or the search tools in the sidebar on the Articles tab.">Knowledge Article</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_lead.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Lead Salesforce Classic include various standard and custom fields that are relevant to the lead. These fields can depend on an organization's configuration and customization.">Lead</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_list_email.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for List Email Salesforce Classic include various standard and custom fields that are relevant to the list email. These fields can depend on an organization's configuration and customization.">List Email</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <a name="search_fields_cex__image_ax1_3qk_mdb"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="search_fields_cex__image_ax1_3qk_mdb" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <a name="search_fields_cex__image_dcf_3qk_mdb"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="search_fields_cex__image_dcf_3qk_mdb" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <a name="search_fields_cex__image_hxk_3qk_mdb"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="search_fields_cex__image_hxk_3qk_mdb" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <a name="search_fields_cex__image_r1t_3qk_mdb"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="search_fields_cex__image_r1t_3qk_mdb" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_live_chat_transcript.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Live Chat Transcript Salesforce Classic include various standard fields that are relevant to the live chat transcript. These fields can depend on an organization's configuration and customization.">Live Chat
                Transcript</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_location.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Location Salesforce Classic include various standard and custom fields that are relevant to the location object. These fields can depend on an organization's configuration and customization.">Location</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_maintenance_plan.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Maintenance Plan Salesforce Classic include various standard and custom fields that are relevant to the maintenance plan object. These fields can depend on an organization's configuration and customization.">Maintenance Plan</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_macro.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Macro Salesforce Classic include various standard fields that are relevant to the macro. These fields can depend on an organization's configuration and customization.">Macro</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_metric.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Metric Salesforce Classic include various standard and custom fields that are relevant to the metric. These fields can depend on an organization's configuration and customization.">Metric</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_note.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Note Salesforce Classic include various standard fields that are relevant to the note. These fields can depend on an organization's configuration and customization.">Note</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_operating_hours.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Operating Hours Salesforce Classic include various standard and custom fields that are relevant to the operating hours. These fields can depend on an organization's configuration and customization.">Operating Hours</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_opportunity.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Opportunity Salesforce Classic include various standard and custom fields that are relevant to the opportunity. These fields can depend on an organization's configuration and customization.">Opportunity</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_order.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Order Salesforce Classic include various standard and custom fields that are relevant to the order. These fields can depend on an organization's configuration and customization.">Order</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_partner_fund_allocation.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Partner Fund Allocation Salesforce Classic include various standard and custom fields that are relevant to the partner fund allocation. These fields can depend on an organization's configuration and customization.">Partner Fund
                Allocation</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_partner_fund_claim.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Partner Fund Claim Salesforce Classic include various standard and custom fields that are relevant to the partner fund claim. These fields can depend on an organization's configuration and customization.">Partner Fund
                Claim</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_partner_fund_request.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Partner Fund Request Salesforce Classic include various standard and custom fields that are relevant to the partner fund request. These fields can depend on an organization's configuration and customization.">Partner Fund
                Request</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_partner_marketing_budget.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Partner Marketing Budget Salesforce Classic include various standard and custom fields that are relevant to the partner marketing budget. These fields can depend on an organization's configuration and customization.">Partner Marketing
                Budget</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_people.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for People Salesforce Classic include various standard and custom fields that are relevant to people. These fields can depend on an organization's configuration and customization.">People</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_party_consent.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Party Consent Salesforce Classic include various standard and custom fields that are relevant to the party consent. These fields can depend on an organization's configuration and customization.">Party Consent</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_performance_cycle.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Performance Cycle Salesforce Classic include various standard and custom fields that are relevant to the performance cycle. These fields can depend on an organization's configuration and customization.">Performance
                Cycle</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_person_accounts.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Person Account Salesforce Classic include various standard and custom fields that are relevant to the person account. These fields can depend on an organization's configuration and customization.">Person Account</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_pricebook.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Price Book Salesforce Classic include various standard fields that are relevant to the price book. These fields can depend on an organization's configuration and customization.">Price Book</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_product.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Product Salesforce Classic include various standard and custom fields that are relevant to the product. These fields can depend on an organization's configuration and customization.">Product</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_product_consumed.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Product Consumed Salesforce Classic include various standard and custom fields that are relevant to the product consumed object. These fields can depend on an organization's configuration and customization.">Product Consumed</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_product_item.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Product Item Salesforce Classic include various standard and custom fields that are relevant to the product item object. These fields can depend on an organization's configuration and customization.">Product Item</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_product_request.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Product Request Salesforce Classic include various standard and custom fields that are relevant to the product request object. These fields can depend on an organization's configuration and customization.">Product Request</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_product_request_line_item.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Product Request Line Item Salesforce Classic include various standard and custom fields that are relevant to the product request line item object. These fields can depend on an organization's configuration and customization.">Product Request Line Item</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_product_transfer.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Product Transfer Salesforce Classic include various standard and custom fields that are relevant to the product transfer object. These fields can depend on an organization's configuration and customization.">Product Transfer</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_product_warranty_term.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Product Warranty Term Salesforce Classic include various standard and custom fields that are relevant to the product warranty term. These fields can depend on an organization's configuration and customization.">Product Warranty
                Term</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_provider_search_sync_log.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Provider Search Sync Log Salesforce Classic include various standard and custom fields that are relevant to the provider search sync log. These fields can depend on an organization's configuration and customization.">Provider Search Sync
                Log</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_question.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Question Salesforce Classic include various standard fields that are relevant to the question. These fields can depend on an organization's configuration and customization.">Question</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_quick_text.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Quick Text Salesforce Classic include various standard and custom fields that are relevant to the quick text. These fields can depend on an organization's configuration and customization.">Quick Text</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_quote.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Quote Salesforce Classic include various standard and custom fields that are relevant to the quote. These fields can depend on an organization's configuration and customization.">Quote</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_report.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Report Salesforce Classic include various standard fields that are relevant to the report. These fields can depend on an organization's configuration and customization.">Report</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_resource_absence.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Resource Absence Salesforce Classic include various standard and custom fields that are relevant to the resource absence. These fields can depend on an organization's configuration and customization.">Resource Absence</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_return_orders.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Return Order Salesforce Classic include various standard and custom fields that are relevant to the return order. These fields can depend on an organization's configuration and customization.">Return Order</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_return_order_line_item.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Return Order Line Salesforce Classic include various standard and custom fields that are relevant to the return order line. These fields can depend on an organization's configuration and customization.">Return Order Line Item</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_reward_fund.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Reward Fund Salesforce Classic include various standard and custom fields that are relevant to the reward fund. These fields can depend on an organization's configuration and customization.">Reward
                Fund</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_reward_fund_type.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Reward Fund Type Salesforce Classic include various standard and custom fields that are relevant to the reward fund type. These fields can depend on an organization's configuration and customization.">Reward Fund
                Type</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_self_service_user.htm&amp;release=264.0.0&amp;type=5" title="Self-service users support only standard lookup searches.">Self-Service User</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_seller.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Seller Salesforce Classic include various standard and custom fields that are relevant to the seller. These fields can depend on an organization's configuration and customization.">Seller</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_service_appointment.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Service Appointment Salesforce Classic include various standard and custom fields that are relevant to the service appointment. These fields can depend on an organization's configuration and customization.">Service Appointment</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_service_contract.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Service Contract Salesforce Classic include various standard fields that are relevant to the service contract. These fields can depend on an organization's configuration and customization.">Service Contract</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_service_crew.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Service Crew Salesforce Classic include various standard and custom fields that are relevant to the service crew. These fields can depend on an organization's configuration and customization.">Service
                Crew</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_service_crew_member.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Service Crew Member Salesforce Classic include various standard and custom fields that are relevant to the service crew member. These fields can depend on an organization's configuration and customization.">Service Crew
                Member</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_service_resource.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Service Resource Salesforce Classic include various standard and custom fields that are relevant to the service resource. These fields can depend on an organization's configuration and customization.">Service Resource</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_service_resource_capacity.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Service Resource Capacity Salesforce Classic include various standard and custom fields that are relevant to the asset object. These fields can depend on an organization's configuration and customization.">Service Resource Capacity</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_service_resource_skill.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Service Resource Skill Salesforce Classic include various standard and custom fields that are relevant to the service resource skill. These fields can depend on an organization's configuration and customization.">Service Resource Skill</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_service_territory.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Service Territory Salesforce Classic include various standard and custom fields that are relevant to the service territory. These fields can depend on an organization's configuration and customization.">Service Territory</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_service_territory_member.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Service Territory Member Salesforce Classic include various standard and custom fields that are relevant to the service territory member. These fields can depend on an organization's configuration and customization.">Service Territory Member</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_shipment.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Shipment Salesforce Classic include various standard and custom fields that are relevant to the shipment object. These fields can depend on an organization's configuration and customization.">Shipment</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_skill.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Skill Salesforce Classic include various standard and custom fields that are relevant to the skill. These fields can depend on an organization's configuration and customization.">Skill</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_skill_requirement.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Skill Requirement Salesforce Classic include various standard and custom fields that are relevant to the skill requirement object. These fields can depend on an organization's configuration and customization.">Skill Requirement</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_social_persona.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Social Persona Salesforce Classic include a field that is relevant to the social persona. This field can depend on an organization's configuration and customization.">Social
                Persona</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_social_post.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Social Post Salesforce Classic include various standard fields that are relevant to the social post. These fields can depend on an organization's configuration and customization.">Social
                Post</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_solution.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Solution Salesforce Classic include various standard and custom fields that are relevant to the solution. These fields can depend on an organization's configuration and customization.">Solution</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_survey.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Survey Salesforce Classic include various standard and custom fields that are relevant to the survey. These fields can depend on an organization's configuration and customization.">Survey</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_badge.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Thanks Badge Salesforce Classic include various standard fields that are relevant to the thanks badge. These fields can depend on an organization's configuration and customization.">Thanks Badge</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_time_sheet.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Time Sheet Salesforce Classic include various standard and custom fields that are relevant to the time sheet object. These fields can depend on an organization's configuration and customization.">Time Sheet</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_time_sheet_entry.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Time Sheet Entry Salesforce Classic include various standard and custom fields that are relevant to the time sheet entry object. These fields can depend on an organization's configuration and customization.">Time Sheet Entry</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_chatter_topics.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Topic Salesforce Classic include various standard fields that are relevant to the topic. These fields can depend on an organization's configuration and customization.">Topic</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_unit_of_measure.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Unit Of Measure Salesforce Classic include various standard and custom fields that are relevant to the unit of measure. These fields can depend on an organization's configuration and customization.">Unit Of Measure</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_user.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for User Salesforce Classic include various standard and custom fields that are relevant to the user. These fields can depend on an organization's configuration and customization.">User</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_work_dot_com.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for WDC Feedback Salesforce Classic include various standard fields that are relevant to the WDC feedback. These fields can depend on an organization's configuration and customization.">WDC Feedback</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_work_order.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Work Order Salesforce Classic include various standard and custom fields that are relevant to the work order. These fields can depend on an organization's configuration and customization.">Work Order</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_work_order_line_item.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Work Order Line Item Salesforce Classic include various standard and custom fields that are relevant to the work order line item. These fields can depend on an organization's configuration and customization.">Work Order Line Item</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_work_type.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Work Type Salesforce Classic include various standard and custom fields that are relevant to the work type object. These fields can depend on an organization's configuration and customization.">Work Type</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e104 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.search_fields_work_type_group.htm&amp;release=264.0.0&amp;type=5" title="Searchable fields for Work Type Group Salesforce Classic include various standard and custom fields that are relevant to the work type group. These fields can depend on an organization's configuration and customization.">Work Type Group</a>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e107 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e110 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e113 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e116 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e120 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
        </tbody>
      </table>

- **[Searchable Fields: Account Brand](https://help.salesforce.com/s/articleView?id=ai.search_fields_account_brand.htm&release=264.0.0&type=5)**  
    Searchable fields for Account Brand Salesforce Classic include various standard and custom fields that are relevant to the account brand. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Account Relationship](https://help.salesforce.com/s/articleView?id=ai.search_fields_account_relationship.htm&release=264.0.0&type=5)**  
    Searchable fields for Account Relationship Salesforce Classic include various standard and custom fields that are relevant to account relationship. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Activities (Events and Tasks)](https://help.salesforce.com/s/articleView?id=ai.search_fields_activities.htm&release=264.0.0&type=5)**  
    Searchable fields for Activities Salesforce Classic include various standard and custom fields that are relevant to Activities. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Address](https://help.salesforce.com/s/articleView?id=ai.search_fields_address.htm&release=264.0.0&type=5)**  
    Searchable fields for Address Salesforce Classic include various standard and custom fields that are relevant to the address object. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Asset Relationship](https://help.salesforce.com/s/articleView?id=ai.search_fields_asset_relationship.htm&release=264.0.0&type=5)**  
    Searchable fields for Asset Relationship Salesforce Classic include various standard and custom fields that are relevant to the asset relationship object. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Location](https://help.salesforce.com/s/articleView?id=ai.search_fields_location.htm&release=264.0.0&type=5)**  
    Searchable fields for Location Salesforce Classic include various standard and custom fields that are relevant to the location object. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Maintenance Plan](https://help.salesforce.com/s/articleView?id=ai.search_fields_maintenance_plan.htm&release=264.0.0&type=5)**  
    Searchable fields for Maintenance Plan Salesforce Classic include various standard and custom fields that are relevant to the maintenance plan object. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Product Consumed](https://help.salesforce.com/s/articleView?id=ai.search_fields_product_consumed.htm&release=264.0.0&type=5)**  
    Searchable fields for Product Consumed Salesforce Classic include various standard and custom fields that are relevant to the product consumed object. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Product Item](https://help.salesforce.com/s/articleView?id=ai.search_fields_product_item.htm&release=264.0.0&type=5)**  
    Searchable fields for Product Item Salesforce Classic include various standard and custom fields that are relevant to the product item object. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Product Request](https://help.salesforce.com/s/articleView?id=ai.search_fields_product_request.htm&release=264.0.0&type=5)**  
    Searchable fields for Product Request Salesforce Classic include various standard and custom fields that are relevant to the product request object. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Product Request Line Item](https://help.salesforce.com/s/articleView?id=ai.search_fields_product_request_line_item.htm&release=264.0.0&type=5)**  
    Searchable fields for Product Request Line Item Salesforce Classic include various standard and custom fields that are relevant to the product request line item object. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Product Transfer](https://help.salesforce.com/s/articleView?id=ai.search_fields_product_transfer.htm&release=264.0.0&type=5)**  
    Searchable fields for Product Transfer Salesforce Classic include various standard and custom fields that are relevant to the product transfer object. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Service Resource Capacity](https://help.salesforce.com/s/articleView?id=ai.search_fields_service_resource_capacity.htm&release=264.0.0&type=5)**  
    Searchable fields for Service Resource Capacity Salesforce Classic include various standard and custom fields that are relevant to the asset object. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Shipment](https://help.salesforce.com/s/articleView?id=ai.search_fields_shipment.htm&release=264.0.0&type=5)**  
    Searchable fields for Shipment Salesforce Classic include various standard and custom fields that are relevant to the shipment object. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Skill Requirement](https://help.salesforce.com/s/articleView?id=ai.search_fields_skill_requirement.htm&release=264.0.0&type=5)**  
    Searchable fields for Skill Requirement Salesforce Classic include various standard and custom fields that are relevant to the skill requirement object. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Time Sheet](https://help.salesforce.com/s/articleView?id=ai.search_fields_time_sheet.htm&release=264.0.0&type=5)**  
    Searchable fields for Time Sheet Salesforce Classic include various standard and custom fields that are relevant to the time sheet object. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Time Sheet Entry](https://help.salesforce.com/s/articleView?id=ai.search_fields_time_sheet_entry.htm&release=264.0.0&type=5)**  
    Searchable fields for Time Sheet Entry Salesforce Classic include various standard and custom fields that are relevant to the time sheet entry object. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Work Type](https://help.salesforce.com/s/articleView?id=ai.search_fields_work_type.htm&release=264.0.0&type=5)**  
    Searchable fields for Work Type Salesforce Classic include various standard and custom fields that are relevant to the work type object. These fields can depend on an organization's configuration and customization.
- **[Searchable Fields: Work Type Group](https://help.salesforce.com/s/articleView?id=ai.search_fields_work_type_group.htm&release=264.0.0&type=5)**  
    Searchable fields for Work Type Group Salesforce Classic include various standard and custom fields that are relevant to the work type group. These fields can depend on an organization's configuration and customization.
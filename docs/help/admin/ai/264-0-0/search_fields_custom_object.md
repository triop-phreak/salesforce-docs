---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbad133a57c697780c34c5bfddad5d459ee41f21e8a54a400b08e79b0a44c751
title: "Searchable Fields: Custom Object"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_fields_custom_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_fields_custom_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d587e775eb0668410fbe926d864497bf4b9b0429fc72f11f9e4e29a696fffc01
description: A custom object that’s associated with a custom tab is searchable by default, even if users don’t add the tab for display. By default, search is disabled for new custom objects. Admins enable Allow Search when setting up new custom objects.
products:
  - Cross Cloud
release: "264"
---
# Searchable Fields: Custom Object

A custom object that’s associated with a custom tab is searchable by default, even if users don’t add the tab for display. By default, search is disabled for new custom objects. Admins enable **Allow Search** when setting up new custom objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note If available, there’s an option when using enhanced lookup search to query all searchable fields, not just the fields checked in the Enhanced Lookup Search (Default) column in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45067e91">Searchable Fields</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d45067e94">Sidebar Search</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d45067e97">Advanced Search</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d45067e100">Standard Lookup Search</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d45067e103">Enhanced Lookup Search (Default)</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d45067e107">Global Search</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d45067e91 ">
            <samp class="parmname">Name</samp>
          </td>

          <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
          </td>

          <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
          </td>

          <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
          </td>

          <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e103 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
          </td>

          <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e107 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d45067e91 ">
            <p>
              <span>All custom auto-number fields and custom fields
                that are set as an external ID</span>
            </p>
            <p style="margin-bottom:0;">(You don't need to enter leading
              zeros.)</p>
          </td>

          <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
          </td>

          <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
          </td>

          <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e100 ">&nbsp;</td>

          <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e103 ">&nbsp;</td>

          <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e107 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d45067e91 ">All custom fields of type email and phone</td>

          <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
          </td>

          <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
          </td>

          <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e100 ">&nbsp;</td>

          <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e103 ">&nbsp;</td>

          <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e107 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d45067e91 ">All custom fields of type text, text area, long text area, and rich text area</td>

          <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e94 ">&nbsp;</td>

          <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
          </td>

          <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e100 ">&nbsp;</td>

          <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e103 ">&nbsp;</td>

          <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d45067e107 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Searchable Fields by Object in Salesforce Classic](https://help.salesforce.com/s/articleView?id=ai.search_fields_cex.htm&release=264.0.0&type=5 "Your search results for a particular object depend on two factors: the type of search and the searchable fields for that object. Salesforce Classic has several search types—sidebar, advanced, global, and lookup.— Each type searches a unique set of fields for each object. Learn which search types and searchable fields are available for a given object.")
- [Create a Custom Object Tab](https://help.salesforce.com/s/articleView?id=platform.creating_custom_object_tabs.htm&type=5&language=en_US)
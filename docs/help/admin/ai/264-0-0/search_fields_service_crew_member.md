---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09e03b575c3950d3dc48226c9150160fa00f5b56513dd6edfc8b49da4fa7ccb2
title: "Searchable Fields: Service Crew Member"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_fields_service_crew_member.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_fields_service_crew_member.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b3bb85abb17b58043b28668e500ab1a5d07ccbcb2833a34a3c61b0576cef10d
description: Searchable fields for Service Crew Member Salesforce Classic include various standard and custom fields that are relevant to the service crew member. These fields can depend on an organization's configuration and customization.
products:
  - Cross Cloud
release: "264"
---
# Searchable Fields: Service Crew Member

Searchable fields for Service Crew Member Salesforce Classic include various standard and custom fields that are relevant to the service crew member. These fields can depend on an organization's configuration and customization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note If available, there’s an option when using enhanced lookup search to query all searchable fields, not just the fields checked in the Enhanced Lookup Search (Default) column in the table.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21943e84">Searchable Fields</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21943e87">Sidebar Search</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d21943e90">Advanced Search</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d21943e93">Standard Lookup Search</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d21943e96">Enhanced Lookup Search (Default)</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d21943e100">Global Search</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d21943e84 ">
              <strong class="uicontrol">Name</strong>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d21943e87 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d21943e90 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d21943e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d21943e96 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d21943e100 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d21943e84 ">
              <p>
                <span id="search_fields_service_crew_member__auto_number_and_ext_id_fields"><a name="search_fields_service_crew_member__auto_number_and_ext_id_fields"><!-- --></a>All custom auto-number fields and custom fields
                  that are set as an external ID</span>
              </p>
              <p style="margin-bottom:0;" id="search_fields_service_crew_member__LeadingZeros"><a name="search_fields_service_crew_member__LeadingZeros"><!-- --></a>(You don't need to enter leading
                zeros.)</p>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d21943e87 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d21943e90 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d21943e93 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d21943e96 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d21943e100 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d21943e84 ">
              <span id="search_fields_service_crew_member__custom_fields"><a name="search_fields_service_crew_member__custom_fields"><!-- --></a>All custom fields of type text, text area, long text area, rich
                text area, email, and phone</span>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d21943e87 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d21943e90 ">&nbsp;</td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d21943e93 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d21943e96 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d21943e100 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
        </tbody>
      </table>
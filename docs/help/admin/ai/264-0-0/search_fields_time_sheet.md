---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55cffd637d01dcd1dcbfb3201facd4ef3955b6635e3f281f30e055b9b4edd4f7
title: "Searchable Fields: Time Sheet"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_fields_time_sheet.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_fields_time_sheet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43cefe60d43e8f7581f8a89529a1ac1b10c1e1f84f231dc3541146f5dd52623f
description: Searchable fields for Time Sheet Salesforce Classic include various standard and custom fields that are relevant to the time sheet object. These fields can depend on an organization's configuration and customization.
products:
  - Cross Cloud
release: "264"
---
# Searchable Fields: Time Sheet

Searchable fields for Time Sheet Salesforce Classic include various standard and custom fields that are relevant to the time sheet object. These fields can depend on an organization's configuration and customization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note If the option is available, you can query all searchable fields using the enhanced lookup search. You’re not limited to the fields checked in the Enhanced Lookup Search (Default) column of the table.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10927e84">Searchable Fields</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d10927e87">Sidebar Search</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d10927e90">Advanced Search</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d10927e93">Standard Lookup Search</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d10927e96">Enhanced Lookup Search (Default)</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d10927e100">Global Search</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d10927e84 ">
              <samp class="parmname"> TimeSheetNumber </samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d10927e87 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d10927e90 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d10927e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d10927e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d10927e100 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d10927e84 ">
              <p>
                <span id="search_fields_time_sheet__auto_number_and_ext_id_fields"><a name="search_fields_time_sheet__auto_number_and_ext_id_fields"><!-- --></a>All custom auto-number fields and custom fields
                  that are set as an external ID</span>
              </p>
              <p style="margin-bottom:0;" id="search_fields_time_sheet__LeadingZeros"><a name="search_fields_time_sheet__LeadingZeros"><!-- --></a>(Don’t enter leading
                zeros.)</p>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d10927e87 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d10927e90 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d10927e93 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d10927e96 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d10927e100 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d10927e84 ">
              <span id="search_fields_time_sheet__custom_fields"><a name="search_fields_time_sheet__custom_fields"><!-- --></a>All custom fields of type text, text area, long text area, rich
                text area, email, and phone</span>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d10927e87 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d10927e90 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d10927e93 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d10927e96 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d10927e100 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
        </tbody>
      </table>
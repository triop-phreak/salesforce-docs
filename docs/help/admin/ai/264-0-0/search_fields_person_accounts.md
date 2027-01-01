---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 502b11c7565f5caee17c68ccf3cbf2f3616603221a2ddcbfa51c85c61a28f117
title: "Searchable Fields: Person Account"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_fields_person_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_fields_person_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39e78c6ff62a3876b5f41ab9ef9c6df37e7d08b1d39774783411ff2a74098b97
description: Searchable fields for Person Account Salesforce Classic include various standard and custom fields that are relevant to the person account. These fields can depend on an organization's configuration and customization.
products:
  - Cross Cloud
release: "264"
---
# Searchable Fields: Person Account

Searchable fields for Person Account Salesforce Classic include various standard and custom fields that are relevant to the person account. These fields can depend on an organization's configuration and customization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions</p>
            <p style="margin-bottom:0;">The available person account fields vary according to
              which Salesforce edition you have.</p>
          </td>

        </tr>
      </tbody>
    </table>

The Person Account object contains fields that originate from both the Business Account and Contact objects. All search terms are compared to all searchable business account and contact fields at the same time.

If available, there’s an option when using enhanced lookup search to query all searchable fields, not just the fields checked in the Enhanced Lookup Search (Default) column in the table.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32129e90">Searchable Fields</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d32129e93">Sidebar Search</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d32129e96">Advanced Search</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d32129e99">Standard Lookup Search</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d32129e102">Enhanced Lookup Search (Default)</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d32129e106">Global Search</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Account Name</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Account Name (Local)</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Account Number</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Account Site</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Assistant</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Assistant Phone</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Billing Address</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Description</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Email</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Fax</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Home Phone</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Mailing Address</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Mobile</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Other Address</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Other Phone</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Shipping Address</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Ticker Symbol</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Title</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <samp class="parmname">Website</samp>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">
              <p>
                <span>All custom auto-number fields and custom fields
                  that are set as an external ID</span>
              </p>
              <p style="margin-bottom:0;" id="search_fields_person_accounts__LeadingZeros"><a name="search_fields_person_accounts__LeadingZeros"><!-- --></a>(You don't need to enter leading zeros.)</p>
            </td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d32129e90 ">All account and contact custom fields of type text, text area, long text area,
              rich text area, email, and phone</td>

            <td data-label="Sidebar Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e93 ">&nbsp;</td>

            <td data-label="Advanced Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e96 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

            <td data-label="Standard Lookup Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e99 ">&nbsp;</td>

            <td data-label="Enhanced Lookup Search (Default)" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e102 ">&nbsp;</td>

            <td data-label="Global Search" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d32129e106 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/resources-global/_corporate/images/checkmark.png" alt="Check"></span>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Searchable Fields by Object in Salesforce Classic](https://help.salesforce.com/s/articleView?id=ai.search_fields_cex.htm&release=264.0.0&type=5 "Your search results for a particular object depend on two factors: the type of search and the searchable fields for that object. Salesforce Classic has several search types—sidebar, advanced, global, and lookup.— Each type searches a unique set of fields for each object. Learn which search types and searchable fields are available for a given object.")
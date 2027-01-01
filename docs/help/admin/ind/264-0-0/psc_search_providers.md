---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47dd3b9e92aab30d2e25eff72a73e52bc0ab17d1cdeb465852f32c26de2155e2
title: Search for Providers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_search_providers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_search_providers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63d87d97875c689c6f85c176a875bccd5e385056c39dc21dc11da203f2619f57
description: Search for a provider from the Benefit Assignments related list or from a Lightning page. Specify search criteria, group and sort search results, and then select the best match for your constituent.
products:
  - Public Sector
release: "264"
---
# Search for Providers

Search for a provider from the Benefit Assignments related list or from a Lightning page. Specify search criteria, group and sort search results, and then select the best match for your constituent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127406e58">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127406e58 ">To use provider search:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127406e58 ">
            <p>Criteria-Based Search and Filter</p>
            <p>AND</p>
            <p>Program and Benefit Management
              Access</p>
            <p>AND</p>
            <p>Provider Management Access</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Public Sector
              Access</p>
          </td>

        </tr>
      </tbody>
    </table>

Depending on how your Salesforce admin has set up the search experience, access provider search from the Benefit Assignments related list or from a Lightning page, such as your org’s home page .

Use provider search to find providers in your network who can deliver services to constituents. Search for providers based on criteria such as:

- The name and type of benefit
- The name and type of provider
- Specialties offered by providers
- The name of a provider facility
- A provider facility’s hours of operation
- Distance range

Group results by a field such as the provider type and sort results by the provider’s name or other criteria. Select suitable providers and apply an action to them. For example, start a flow to create a referral for a constituent to visit a provider facility.

## Considerations for Using Provider Search

- The search results panel shows up to 2,000 records. So if a search generates 2,500 results, provider search only shows 2,000 records in the results panel. If you apply aggregation criteria, provider search filters the 2,000 records in the results panel to match the criteria. It doesn’t filter all 2,500 results.
- You can view up to 10 groups in the search results.
- The Relative Location field shows a city name, but you can also search by street name, state or province, or any other address attribute that Google MapsTM can use to extract information.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c390abf14481f879cc036756057aec879d9bb3d8fbab7b86f0dd5c181a135fe6
title: Refine Your Search for Companies to Import
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_data_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_data_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd306c18d499749c4b4b953ea8322b6c1d0bdac35b95e3f9142925fb6ba762e9
description: Narrow your Discover Companies search results to the most ideal prospects.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Refine Your Search for Companies to Import

Narrow your Discover Companies search results to the most ideal prospects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2373e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2373e66 ">To search for companies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2373e66 ">Read on all fields on the external object included in the Lightning Data
              package</td>

          </tr>
        </tbody>
      </table>

- Use free-text search.
    
    You can group search terms by using quotation marks, use an asterisk (\*) to find items that match zero or more characters in the middle or at the end of your query, and use a question mark (?) to find items that match a single character in the middle or at the end of your query.
- To search for specific values on a field, use advanced search.
    
    ![Advanced search dialog for Discover Companies. Search field contains "education" and results all include "Education." Advanced search contains State = Wisconsin](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/data_quality/images/data_quality_discover_companies_search_advanced.png)
    
    Separate multiple values with commas. You can’t use an asterisk (\*) or a question mark (?) to represent characters. Advanced search applies an AND operation between fields, and an OR operation between multiple values for a single field.
- Filter your results for values specific to the data source you select.
    
    In filters representing a range, you can leave the min field bland to perform a “less than” search, or leave the max field blank to perform a “greater than” search. Use k as a US English abbreviation for thousand, m for million, and b for billion. For example, 150m = 150,000,000.

#### See Also

- [_AppExchange_: Lightning Data](https://appexchange.salesforce.com/appxStore?type=Data)
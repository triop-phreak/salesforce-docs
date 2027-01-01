---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7455f376fcd5f9c9f0fb1c8e160cf174b609d9f6c424b3fcb95562cd9146ef9
title: Create Hyperlinks for Search Result Fields in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_search_setupcreate_hyperlinks_for_search_result_fields_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_search_setupcreate_hyperlinks_for_search_result_fields_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0451202cd6db88b89dddc278c03973eaa42b7f4c8be6f09c9d7270ee222cf95d
description: Simplify the vehicle inventory search experience for your users by creating hyperlinks for record names displayed in search results. Map text-type fields on the Vehicle Searchable Field object to lookup-type fields that are derived from various source obects. The record names in the search results are converted from plain text to hyperlinks because the ID fields help identify a record in your org. Users can click the hyperlink for a record name in the search results to navigate to the record pages for vehicle, location, or product.
products:
  - Automotive
release: "264"
---
# Create Hyperlinks for Search Result Fields in Automotive Cloud

Simplify the vehicle inventory search experience for your users by creating hyperlinks for record names displayed in search results. Map text-type fields on the Vehicle Searchable Field object to lookup-type fields that are derived from various source obects. The record names in the search results are converted from plain text to hyperlinks because the ID fields help identify a record in your org. Users can click the hyperlink for a record name in the search results to navigate to the record pages for vehicle, location, or product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145761e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145761e63 ">To create result field mappings for a searchable object configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145761e63 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Make sure that you create a searchable object configuration for Vehicle Searchable Field.

1. From Setup, enter Criteria in the Quick Find box, then select **Criteria-Based Search and Filter**.
2. On the Searchable Object Configuration tab, click a record.
3. Click **Edit** in the Result Field Mappings section.
4. For each row that shows search result fields that aren’t lookups, select **Do not map** in the Source Object column.
5. For all Searchable Object Field rows that show lookup fields that are used in search results, select Vehicle Searchable Field as the source object.
6. Select the lookup-type field that you want to use for mapping.
7. Repeat steps 5 and 6 for all required search result fields that you want to convert into hyperlinks.
8. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

A Salesforce admin at Neo Motors has selected Dealer Name and Vehicle Name as result fields for vehicle inventory search.

Dealer Name is a text field on Vehicle Searchable Field and is derived from the Account ID field on Account record of a dealer.

Vehicle Name is a text field on Vehicle Searchable Field and is derived from the Vehicle ID field on Vehicle record.

The admin creates a searchable object configuration for Vehicle Searchable Field.

The admin creates these Result Field Mappings:

  
| Searchable Object Field | Source Object | Source Object Field |
| --- | --- | --- |
| Dealer Name | Vehicle Searchable Field | Account ID |
| Vehicle Name | Vehicle Searchable Field | Vehicle ID |

A user searches for vehicles using criteria such as exterior color and model name. In the search results, the user can see the Vehicle Name and Dealer Name information for each record that the search generates. The names are hyperlinks that the user can click to open the specific Account and Vehicle records respectively.

For example, the user sees Dream Dallas Dealers hyperlinked for Dealer Name, and NeoSport LS 2019 Premium hyperlinked for Vehicle Name. The user can open both records by clicking the hyperlinks.

After you create Result Field Mappings for a searchable object configuration record, the mappings are applied to all searchable object configurations that use the same searchable object.

#### See Also

- [_Salesforce Help_: Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter.htm&language=en_US)
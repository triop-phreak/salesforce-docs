---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15724e12dc0d7e5be3329663495d8abfa91f727a2b0162ab6293ac800a87864a
title: How Search Crowding Affects Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_crowding_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_crowding_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a26e8176888cdeb78358b1e5cb896476f59777bbb477dc71e1d4011a0a2a1b7e
description: Search crowding–having too many unhelpful search results–can overwhelm you with irrelevant records and slow down search. To avoid search crowding, the search engine limits the number of records it analyzes. Learn how to adjust your searches for the best results.
products:
  - Cross Cloud
release: "264"
---
# How Search Crowding Affects Search Results

Search crowding–having too many unhelpful search results–can overwhelm you with irrelevant records and slow down search. To avoid search crowding, the search engine limits the number of records it analyzes. Learn how to adjust your searches for the best results.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:40%">
        <col style="width:40%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8358e38">Issue</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8358e41">Example</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8358e44">Suggestion</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e38 ">Search term matches too many records</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e41 ">You search for <kbd>Industrial</kbd>, and search finds 3,200 matching
            records. Search limits the results to the first 2,000 records found, so 1,200 records aren’t
            included in your search results.</td>

          <td data-label="Suggestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e44 ">Use a more specific search term, such as <kbd>Industrial Computing San
              Francisco</kbd>. Also be specific about the type of object that you’re searching for.
            For example, if you’re looking for an account record, search for <kbd>Industrial
              Computing</kbd> in Accounts.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e38 ">Limited permissions or access to records</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e41 ">There are 2,800 matching records. Search analyzes only 2,000 records, which can include
            records you don’t have access to. Of the 2,000 analyzed, you don’t have access to 100 of them
            so you don’t see them in your results. You only see 1,900 records returned.</td>

          <td data-label="Suggestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e44 ">Make your search more specific by entering the complete term. The search engine’s
            priority is to return accessible records for users with limited access in an org. Admins can
            also check profile and permission settings for access to objects.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e38 ">Lookup search returns fewer results</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e41 ">
            <p>From an account record, you search for <kbd>Hotel</kbd> in the parent
              account name field. There are 150 matching records. </p>
            <p style="margin-bottom:0;">For Salesforce Classic, if enhanced
              lookups is enabled, you see 25 results at a time and can page through to see the remaining
              results. If enhanced lookups is disabled, you see all records at once on a single page. In
              the advanced search, only the first matching 200 results get returned, and you see a message
              to refine the search criteria.</p>
          </td>

          <td data-label="Suggestion" class="slds-cell-wrap" style="vertical-align:top;" headers="d8358e44 ">When you use lookup fields to associate two records, enter the complete name. For
            example, enter <kbd>Jupiter Hotels</kbd> instead of just
            <kbd>Hotels</kbd>. A lookup search uses only the record name. Lookup searches
            also have extra result limits and filters, depending on how an admin configures them.
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Refine Search With Wildcards and Operators](https://help.salesforce.com/s/articleView?id=ai.search_with_wildcards_operators.htm&release=264.0.0&type=5 "Get more control over your search results by using wildcards and operators in your searches. Using wildcards and operators in your searches can ensure you’re seeing all applicable records in your search results. Learn how to use them and their limitations.")
- [Filter and Sort Search Results in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.search_refine.htm&type=5&language=en_US)
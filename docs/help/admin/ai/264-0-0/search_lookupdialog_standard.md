---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eab52eda3702aefc9a9addf92158cc2073a51b3c0c4191af2ab5ba469f17301d
title: Standard Lookups in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_lookupdialog_standard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_lookupdialog_standard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e414e504128c3f5d2c0782ec74dc2c88e8abc506a129415ee729934c7f1604b5
description: Standard lookups search through a limited set of searchable fields per object and users can’t refine search results.
products:
  - Cross Cloud
release: "264"
---
# Standard Lookups in Salesforce Classic

Standard lookups search through a limited set of searchable fields per object and users can’t refine search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

## Availability

Standard lookups are available for most standard objects. All lookup fields use standard lookups by default.

## Search Behavior

- When you perform a blank lookup, a list of recently viewed records displays in the lookup search dialog. For standard lookups, records are listed in alphabetical order by the primary record name field. For enhanced lookups, records are ordered according to when you last viewed them.
- Blank lookups for user records have slightly different behavior. If an admin selects **Use Recently Viewed User Records for Blank and Auto-Complete Lookups** on the Search Settings page, the user’s 200 most-recent records are returned and sorted in alphabetical order by first and last name. If this setting isn’t selected, the 200 most-recent records from across the org are returned and sorted in alphabetical order by first and last name. It also stops populating records when the 200 record limit is reached, due to search crowding.
- Standard lookups search selected Name fields for objects.
- A wildcard is appended to each of your search terms. For example, a search for bob jo is really a search for bob\* jo\* and returns items with _bob jones_, _bobby jones_, or _bob johnson_.
- Standard lookup queries match your search term against the org’s database (not the search index) without breaking up the term into separate tokens.
- Spell correction isn’t performed on search terms.

## Search Results

Most standard lookups return up to 200 of the most-relevant records and allow you to page through 50 records at a time. Lookup searches for campaigns return only the top 100 results. If you’ve gone through all the results and still don’t see the desired record, enter a more specific search term.

Avoid result limits by making your search more specific. If lookup search results exceed the results limit, a user's most recently accessed records aren't included in their results. For example, a lookup search for Acme finds 205 matching results, which are prioritized in order from earliest to most recently accessed. That means 5 of the 205 matching records that aren't included in the results are the user's most recently accessed records.

Results are listed in alphabetical order by the primary record name field.

![Standard lookup results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/search_standard_lookup.png)

You can’t sort, filter, or customize the columns in the search results.

Salesforce returns matches for a custom object only if your admin has associated a custom tab with it. You don’t have to add the tab for display.

Consider converting standard lookups into enhanced lookups for better search results. Admins enable enhanced lookups.
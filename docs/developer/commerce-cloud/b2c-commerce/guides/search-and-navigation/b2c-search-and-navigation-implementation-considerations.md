---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5747ff3572b54c2866517181a01733113a45cb4b5e2e5784c96daa0ff8a990f
title: Search and Navigation Implementation Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/search-and-navigation/b2c-search-and-navigation-implementation-considerations.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-search-and-navigation-implementation-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dce9178d89903010d8b610d15d4c6c010ad62ed67487d41f15fef646dde212f
products:
  - B2C Commerce
---
# Search and Navigation Implementation Considerations

Guidelines and requirements you may want to consider as you implement search and navigation throughout your storefront.

## Requirements Phase

Identify how many types of search are required for the solution. For example, do you want different behavior or presentation for different categories: top sellers versus clearance items or for content assets versus products?

Paging logic:

- Determine which pages show search results.
- Determine how many search results to show per page.
- Determine what happens when:
  - No search results are defined for a category or product
  - Less than the planned number of search results are defined for a category or product. For example, you want to redirect a search to a category page or another page to provide the user with more results.
  - More than the planned number of search results are defined for a category or product. For example, you want the customer to be able to refine their search.

Sorting and ranking logic:

- Determine how many ways a customer might want to sort results
- Determine whether you want to promote specific products through search
- Determine what happens when:
  - Multiple sorts are applied in a specific order
  - Ranking logic is applied to reposition results after sorting

Indexing attributes:

- Identify what additional information is required for indexing, so that customers can search on it. Every attribute that is needed for indexing must be marked as searchable.
- Identify required search features, including:
  - Category placement
  - Search placement
  - Search rank
  - Text relevance boosting

Maintaining indexes:

- Identify how data for indexes will be maintained (for example, import, manual, programmatic, or other):
  - During development
  - When the site is live
- If the merchant plans to manually create search indexes in the Business Manager, identify:
  - Who will be responsible for creating them
  - If there will be a review process
  - How they are tested
  - How search indexes are replicated with catalog data

If the merchant plans to import search index definitions, define the import process. If possible, implement it as a job within Salesforce B2C Commerce, to take advantage of the scheduling and notification functionality built into B2C Commerce. If you intend to perform regular index updates, these can also be scheduled in Business Manager.

## Design Phase

During the design phase, merchants should consider the day-to-day operational overhead associated with creating and maintaining search indexes manually within B2C Commerce, especially merchants with large product catalogs. This process includes examining current customer searches, identifying needed changes, configuring dictionaries and indexes, and manually building and replicating indexes.

## Build Phase

Build code to support search requirements.

## Development/Test Phase

To facilitate development and testing, you must:

- Create users with permissions that are in line with merchant-defined business processes.
- Create an initial set of test search results.
- Use a test plan to make sure that all use cases are reviewed, including current Storefront searches, if known.
- Test the import process, if applicable.

## Best Practices

Salesforce recommends the following best practices:

- Show all variations for sale; don't attempt to narrow the results by variation using scripts to process search results. For example, if color is a slicing attribute, show all iPods in all colors, don't attempt to iterate over the results to pull out only pink iPods via scripts. While this can be done, it requires post-processing of the full result set, which can impact the search performance. Instead, it's recommended that you add a search refinement that lets the customer drill down a specific selection.
- Any result processing that requires that you iterate through all the results can make search a lot slower.
- Be careful when applying text relevance boosting. Because this feature is site wide, it can have unexpected consequences if not applied with the full search set in mind.
- Make sure that scheduled indexing is disabled when you replicate index information from staging to production.

### Performance Recommendations

If you have a large catalog of products and you want to improve the speed of search, try to make the size of your indexes smaller. See the size of an index after it's built on the Search > Search Indexes page. Usually, the number of attributes being indexed is what determines index size. Add stop words to decrease the size of the index.

However, if you decrease the number of searchable attributes, this means that the search results might be less accurate.

If you have an average size catalog of products, decreasing index size isn't normally a concern.

### Testing Recommendations

We recommend testing the top 50–100 searches on your site as a baseline to make sure that the search results are returned in the order that you prefer.

## Limitations

Consider the following limitations when designing search features.

- Parallel product searches and contextual searches are currently not supported.
- Salesforce B2C Commerce currently supports only one index based on real-time data: the availability index. This index, based on an inventory list can support one or more sites. Multiple sites that use the same inventory list also use the same search availability index.

## Paging Results

Use the productgrid.isml templates in the SiteGenesis application to control the number of search results returned and the display of search results. Use the productnav.isml templates to control the look of the paging bar that has the previous and next buttons, and the links to each page of results. Both templates are located in the SiteGenesis Storefront Core cartridge in default\\search. The SiteGenesis application includes customer paging preferences.

## Quality of Search Testing

We recommend you test the quality of your searching regularly and we’ve prepared some resources to help with your testing.

### Reports & Dashboards

Use these resources with the Reports & Dashboards Search Conversion reports.

- [Quality of Search Feedback Form](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/NEWQualityofSearchTestingforB2CCommerce-ReportsandDashboards.xlsx) for Reports & Dashboards (after July 13, 2020): A Quality of Search Feedback Form to be used along with the Best Practices of Site Search Optimization methodology.
- [Quality of Search Feedback Form](https://org62.my.salesforce.com/sfc/p/#000000000062/a/0M000000YDxv/mTbt.-YjG7DgP6TQBpPV3dBHXisiBSl7wesIZDr6-N4) for Business Manager Reporting (before July 13, 2020): A Quality of Search Feedback Form to be used along with the Best Practices of Site Search Optimization methodology.

### Historical Reports

(Formally Business Manager Analytics)

These reports are being deprecated. Use the Historical Reports module to generate reports and review data for dates before January 1, 2017.

- [Quality of Search Template How-To (1 of 2)](https://salesforce.vidyard.com/watch/gqqAZYDajSebL2Pw8ZjQiu): This video walks through how to download the Search Conversion Report from Business Manager and import it into the Quality of Search Testing Tool Template.
- [Quality of Search Template How-To (2 of 2)](https://salesforce.vidyard.com/watch/FFE6zS9zxpYRDqq4mwpPiu): This video walks through the Quality of Search Testing Methodology and how to execute it using Business Manager tools and reports.

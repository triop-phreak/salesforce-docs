---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebed02a2af3f117c7916dd89cdec4ea5c4728ab0f8550b83f1aa2b00ecd9786d
title: Search Your Tableau Site
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/search.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/search.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d5bd71875dad28aec4287e1eb04b0dedc5f06a71ddc60afee7258590553a50a
description: Use quick and full search to find content on your Tableau site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Search Your Tableau Site

Tableau Server and Tableau Cloud offer search capabilities to help you navigate to and discover the content on your site. Search can retrieve all the content that is available on your Site and in your Personal Space, but it will only show the content that you have access to view. Tableau provides two primary search experiences: quick search and full search.

## Quick search

![Brief search results](/tableau/current/en-us/pro/desktop/en-us/Img/omnibox_new.jpg)

You can access Search by clicking into the search bar in the top right-hand corner of any page on your Tableau Server or Tableau Cloud site. As you type, quick search dynamically renders content suggestions corresponding to the characters you’ve typed. Quick search matches your query terms to the keywords in content Title or Owner fields, and it ranks results through a combination of quality, popularity, and relevance signals, increasing the likelihood that the content you’re looking for shows up at the top of the results page. You can click on these results to navigate directly to the content, or you can press Enter, which will land you on the search results page.

When you click into the search bar, you will also see the past queries you have typed, as well as quick link buttons for a subset of content types and content owners, corresponding to the owners of the content that you’ve recently viewed. When you click a quick link button, you’ll navigate to the search results page with the applied scope of the button you just clicked. From there, you can type a search with that applied scope.

## Full search

When you navigate from the quick search experience to the search results page, you are in the full search experience. By default, the results are shown in Mixed View, which is a combination of grid and list view, depending on the content type.

![Full search results page](/tableau/current/en-us/pro/desktop/en-us/Img/quick_search_overview.png)

To change the way the results are displayed, select Show As > List View. List View provides more field metadata per result.

![Filters button](/tableau/current/en-us/pro/desktop/en-us/Img/search_filters_toggle.png)

You can filter your results by content type such as All, Views, Workbooks, and Data Sources. You can further refine your search results with the other filters located above the results. To see more results for a given content type, click See All or select a particular content type from the content type menu. When you're in the single content type view, you can also change the Sort By options. By default, results are sorted by relevance, which ranks results by various usage, quality, and personalization attributes. Some content types can also be sorted by popularity, which uses the frequency and recency of content item views to order the results. For Data Sources, Tables and Objects, and Databases and Files, sorting by popularity orders the results by the number of connected workbooks.  
![Clear option](/tableau/current/en-us/pro/desktop/en-us/Img/nav_filter3.png)

Tableau Catalog users may see search results for non-embedded databases and tables before ingestion to catalog is finished. When this happens, if you click this entry from the quick search results, a "Showing partial results…" warning message displays. If you review the search results page, the entry is grayed out until ingestion to catalog is complete.

To find tips on making the most of Tableau search, see[](https://www.tableau.com/blog/evolution-tableau-search-and-best-practices-finding-relevant-content)

[Blog: The Evolution of Tableau Search and Best Practices for Finding Relevant Content.](https://www.tableau.com/blog/evolution-tableau-search-and-best-practices-finding-relevant-content)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01bede305cb56b40d8d5de3645d234edda47afce95b9a5de761e88eacf6128db
title: How Criteria-Based Search and Filter Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/criteria_based_search_filter_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c44e747f612c809d127dda10ca4d316d360185fe114832c485b4e9f95c4b66db
description: Design the search experience that your users need. Users often search for information that isn’t stored in a single object, so their visibility into complex sets of data is limited. With Criteria-Based Search and Filter, you can configure a search based on a single searchable object that combines data that is spread across multiple objects and fields. You can also embed CBSF into Screen Flows, allowing users to search and filter records as part of a guided, multi-step process and pass selected record IDs to subsequent flow steps. For example, you can choose which fields users can select for the search and how they can view and act on the results. You can also include distance parameters to define the scope of the search.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How Criteria-Based Search and Filter Works

Design the search experience that your users need. Users often search for information that isn’t stored in a single object, so their visibility into complex sets of data is limited. With Criteria-Based Search and Filter, you can configure a search based on a single searchable object that combines data that is spread across multiple objects and fields. You can also embed CBSF into Screen Flows, allowing users to search and filter records as part of a guided, multi-step process and pass selected record IDs to subsequent flow steps. For example, you can choose which fields users can select for the search and how they can view and act on the results. You can also include distance parameters to define the scope of the search.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, Nonprofit Cloud for Grantmaking, and Public Sector Solutions. View edition availability. <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_editions_perms.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and required permissions for Criteria-Based Search and Filter.">View edition availability</a>.</td></tr></tbody></table>

## What Is a Searchable Object?

A searchable object gathers information from multiple objects and fields that you define and consolidates the data. For example, your asset inventory data is spread across multiple objects, such as Account, Location, Product, and Asset. You want users to find a single record that shows them the name of a distributor and their address, along with the quantity of a particular product that they have in stock. Each piece of information in the resulting record is derived from different objects.

## Components of Setting Up Search

There are three main parts to setting things up.

- Search Criteria Configuration:
    
    Create a search criteria configuration to select fields from the searchable object for different purposes.
    
    - Select which fields users can use as search criteria
    - Select the list or card display format for search results
    - Select the OmniStudio FlexCard used to display search results in a card view
    - Select which fields users can view as search result display columns in a list view
    - Select the type of filter criteria, grouping and aggregation or filter fields
    - Select by which fields users can group and aggregate or filter search results
    - Select by which fields users can sort search results
    - Select what actions users can take on search results
    - Select distance parameters such as the relative location field and maximum distance ranges to determine the scope of the search, and choose whether to show search results in a map
- Searchable Object Data Sync Information:
    
    Create a searchable object configuration that can be used across multiple search criteria configurations.
    
    - If you use a Data Processing Engine to update records in the searchable object, select an active Data Processing Engine definition.
    - Create field mappings to convert relevant search criteria fields into picklists.
    - Specify an alternative display format for filter fields.
    - Create field mappings to convert relevant search result fields in a list view into hyperlinks.
    - Select text area fields with pipe-separated values to parse.
- Search Action Configuration:
    
    Configure the list of actions that users can take after they search for records.
    
    Create multiple search action configurations to create Flow-based or Lightning Web Component-based actions.

## Search Implementations

Some products provide a predefined implementation of Criteria-Based Search and Filter, and some products don’t. For these products, you must manually create the configurations.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/images/icon_example.png)

Example

In Automotive Cloud, you can use a predefined searchable object and a Data Processing Engine (DPE) template to set up search for vehicle inventory.

In Health Cloud, you create your own searchable object and configurations to set up search for providers.

In Public Sector Solutions, you can use a predefined searchable object, a DPE template, and a predefined search criteria configuration to set up search for care providers.

In Manufacturing Cloud, you create your own searchable object, configurations, and DPE definitions to set up search for asset inventory or distributor data.

In Education Cloud, you can use a predefined searchable object and a Data Processing Engine (DPE) template to set up search for campuses, learning programs, and support programs in Campus and Program Finder.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 89ca91dd5098f709efd7fffcf3727e6c7f4ca5617ef1c00717a364e51d2591d4
title: OMSAnalytics Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_ConnectAPI_OMSAnalytics_methods.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_OMSAnalytics_methods.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32da288bc9cd2afb46d8e7e485651a7cff10aa88cd75bbde69ed444df2269f98
description: These methods are for OMSAnalytics. All methods are static.
---
# OMSAnalytics Class

These methods are for OMSAnalytics. All methods are static.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm "The ConnectApi namespace (also called Connect in Apex) provides classes for accessing the same data available in Connect REST API. Use Connect in Apex to create custom experiences in Salesforce.")

- **[getTextClassificationsBulkResults(ids)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_OMSAnalytics_getTextClassificationsBulkResults.htm)**  
    Gets text classification results for request IDs.
- **[productsExpand(scope, products, expand)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_OMSAnalytics_productExpand.htm)**  
    Fetches expanded details of a product that aren’t found in the sObject. The expanded variable fields, such as return reasons, are added as output. This method supports an extensibility framework that lets the context user override the existing implementation so they can fetch the data from third-party apps. The application doesn’t require two separate APIs to get return reasons.
- **[productsReturnRate(pageParam, pageSize)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_OMSAnalytics_productReturnRate.htm)**  
    Gets pages of data showing the return rates of products that are calculated by the Customer Data Platform. Return data is paginated in descending order.
- **[productsReturnRate(pageParam, pageSize)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_OMSAnalytics_productsReturnRate_1.htm)**  
    Get a page of products and their return rates.
- **[productsReturnRate(pageParam, pageSize, products)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_OMSAnalytics_productsReturnRate_2.htm)**  
    Get a page of products and their return rates for a list of product IDs.
- **[submitTextClassificationsRequest(textClassificationsRequestInput, llmType)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_OMSAnalytics_submitTextClassificationsRequest.htm)**  
    Submits a text classification request to Einstein
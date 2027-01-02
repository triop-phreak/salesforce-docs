---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68ddfb134d8b0897bb486b4a6dad628e7f9e39d1cc8f345fcb254167cee2c210
title: OMSAnalytics Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-omsanalytics-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-omsanalytics-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8edcd005e6629599fb289456daef194089182d856fbaeea25dac61c8f79d6757
products:
  - Salesforce Platform
---

# OMSAnalytics Class

These methods are for `OMSAnalytics`. All methods are static.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

-   **[getTextClassificationsBulkResults(ids)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-omsanalytics-gettextclassificationsbulkresults.md)**  


    Gets text classification results for request IDs.

-   **[productsExpand(scope, products, expand)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-omsanalytics-productexpand.md)**  


    Fetches expanded details of a product that aren’t found in the sObject. The expanded variable fields, such as return reasons, are added as output. This method supports an extensibility framework that lets the context user override the existing implementation so they can fetch the data from third-party apps. The application doesn’t require two separate APIs to get return reasons.

-   **[productsReturnRate(pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-omsanalytics-productreturnrate.md)**  


    Gets pages of data showing the return rates of products that are calculated by the Customer Data Platform. Return data is paginated in descending order.

-   **[productsReturnRate(pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-omsanalytics-productsreturnrate-1.md)**  


    Get a page of products and their return rates.

-   **[productsReturnRate(pageParam, pageSize, products)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-omsanalytics-productsreturnrate-2.md)**  


    Get a page of products and their return rates for a list of product IDs.

-   **[submitTextClassificationsRequest(textClassificationsRequestInput, llmType)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-omsanalytics-submittextclassificationsrequest.md)**  


    Submits a text classification request to Einstein



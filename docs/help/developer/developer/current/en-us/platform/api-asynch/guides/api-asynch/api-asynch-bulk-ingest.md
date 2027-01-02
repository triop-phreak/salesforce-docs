---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b8bdb02c08ba2a5362155b85b4a057e24fdca7b7face1aff7784306935f355d
title: Bulk API Ingest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/api-asynch-bulk-ingest.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/api-asynch-bulk-ingest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d9e863bb8232d5f219cb8f5ed11c16cc6661f8b1f8c105ae2636c006514e2ae
products:
  - Salesforce Platform
---

# Bulk API Ingest

With Bulk API, you can insert, update, or upsert large data sets into your Salesforce org. Prepare a CSV, XML, or JSON file representation of the data you want to upload, create a job, upload job data, and let Salesforce take care of the rest.

Bulk API ingest limits are described in [Bulk API and Bulk API 2.0 Limits and Allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm) in the *Salesforce Developer Limits and Allocations Quick Reference*

-   **[Plan Bulk Data Loads](https://developer.salesforce.com/docs/platform/api-asynch/guide/planning/asynch-api-planning-intro.md)**  


    Bulk API performance depends on the type of data that you're loading, as well as any workflow rules and triggers associated with the objects in your batches. It's useful to understand the factors that determine optimal loading time.

-   **[Install cURL](https://developer.salesforce.com/docs/platform/api-asynch/guide/quickstart/asynch-api-quickstart-set-up-client.md)**  


    The Bulk API uses HTTP GET and HTTP POST methods to send and receive CSV, XML, and JSON content, so it’s simple to build client applications using the tool or the language of your choice. This quick start uses a command-line tool called cURL to simplify sending and receiving HTTP requests and responses.

-   **[Walkthrough Sending HTTP Requests with cURL](https://developer.salesforce.com/docs/platform/api-asynch/guide/quickstart/asynch-api-quickstart-requests-intro.md)**  


    With cURL now configured, you can start sending HTTP requests to the Bulk API.

-   **[Prepare Data Files](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles/datafiles-intro.md)**  


    The Bulk API processes records in comma-separated values (CSV) files, XML files, or JSON files.

-   **[Load Binary Attachments](https://developer.salesforce.com/docs/platform/api-asynch/guide/binary/binary-intro.md)**  


    The Bulk API can load binary attachments, which can be Attachment objects or Salesforce CRM Content.

-   **[Request Basics](https://developer.salesforce.com/docs/platform/api-asynch/guide/basics/asynch-api-basics-intro.md)**  


    Here are some Bulk API request basics, including the format of URIs used to perform operations and details on how to authenticate requests using a session header.

-   **[Work with Batches](https://developer.salesforce.com/docs/platform/api-asynch/guide/batches/asynch-api-batches-intro.md)**  


    A batch is a set of records sent to the server in an HTTP POST request. Each batch is processed independently by the server, not necessarily in the order it’s received.



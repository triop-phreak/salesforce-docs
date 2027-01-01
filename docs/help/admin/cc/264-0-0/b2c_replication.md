---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bf32991729b8f8eef2801051e3e7eb5073e314df4e7d963b587ffdfa270cfeb
title: Replication in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 236cb392d0c15710b1c5f457fbb7e5528085b5850a706276f5851b9867be7878
description: Replication securely copies selected storefront data or a code version from a staging instance to a development or production instance on your Primary Instance Group (PIG). It’s a two-step procedure that first transfers the data or code version and then publishes the data or activates the code version.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Replication in B2C Commerce

Replication securely copies selected storefront data or a code version from a staging instance to a development or production instance on your Primary Instance Group (PIG). It’s a two-step procedure that first transfers the data or code version and then publishes the data or activates the code version.

## How B2C Commerce Replication Works

Replication in B2C Commerce copies selected storefront data or a code version from a staging instance to a development or production instance in your Primary Instance Group (PIG). A replication process has two steps. First, B2C Commerce transfers the data or code version to the target instance. Then it publishes the data or activates the code version. You can run both steps as one process or run them separately.

## Types of B2C Commerce Replication

Data replication copies data, metadata, and files. It works at two levels: global data that applies to the whole organization, such as catalogs and price books, and site-level data, such as campaigns, promotions, and search indexes. Code replication transfers a code version and activates it on the target instance. To make small updates to specific products, price book entries, or content assets in production, use granular replication, which complements data replication but doesn't replace it.

## Where to Manage B2C Commerce Replication

Log in to the staging instance, open the App Launcher in Business Manager, and then select Administration > Replication. You run all replication processes on the staging instance, including undo. Run a process manually or schedule it. Replicating to a developer sandbox isn't supported. To populate a sandbox with data, export from staging and import to the sandbox.

- **[Replication Processes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_replication_processes.htm&release=264.0.0&type=5)**  
    A replication process performs a replication or rolls back a previous replication. You can run a replication process manually or schedule it to run automatically in B2C Commerce.
- **[Code Replication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_code_replication.htm&release=264.0.0&type=5)**  
    Code replication transfers a code version from staging to a development or production instance and activates it on the target instance.
- **[Data Replication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication.htm&release=264.0.0&type=5)**  
    Data replication copies data, metadata, and files from staging to a development or production instance.
- **[Page Cache and Replication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_page_cache_replication.htm&release=264.0.0&type=5)**  
    Both code and data replication affect the page cache. Certain replication tasks automatically invalidate and refresh the cache. In other cases, you clear the cache manually.
- **[Troubleshooting Replication in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshooting_replication.htm&release=264.0.0&type=5)**  
    These tips can help you troubleshoot some common replication issues.
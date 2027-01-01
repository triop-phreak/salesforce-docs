---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1154ba21ed57ccf93a68c7f1980a99af51ffdb1dcb00114de9a8415a44c3a074
title: Set Up File Access in Amazon S3
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_external_storage_access_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_external_storage_access_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7d6ca6184fcdbb11dd8edb6ebc0c948134dbe4e4e3ed5e6802931c8959a02cb
description: Set up Amazon S3 and use Files Connect to set up Amazon S3 as an external storage system in Salesforce.
products:
  - Public Sector
release: "264"
---
# Set Up File Access in Amazon S3

Set up Amazon S3 and use Files Connect to set up Amazon S3 as an external storage system in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Considerations for Setting Up File Access in Amazon S3

Before you set up and use files in Amazon S3, review these considerations.

- Salesforce uses Files Connect to access files from external systems, including Amazon S3. While Files Connect is supported in both Salesforce Classic and Lightning Experience, the integration with Amazon S3 is only available in Lightning Experience.
- Since Salesforce uses presigned URLs to work with files in an Amazon S3 bucket, make sure your Amazon S3 buckets are accessible on the same network that users access Salesforce from.

1. **[Create and Assign Admin Permissions to Access Files in Amazon S3](https://help.salesforce.com/s/articleView?id=ind.psc_create_and_assign_admin_permissions_to_access_files_in_amazon_s3.htm&release=264.0.0&type=5)**  
    Create a permission set for the admins to connect to Amazon S3 and manage files in Amazon S3 buckets.
2. **[Set Up the Salesforce Connection to Amazon S3](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_the_salesforce_connection_to_amazon_s3.htm&release=264.0.0&type=5)**  
    Access, link to a record, and stream Amazon S3 files by configuring Amazon S3 as an external data source in Salesforce.
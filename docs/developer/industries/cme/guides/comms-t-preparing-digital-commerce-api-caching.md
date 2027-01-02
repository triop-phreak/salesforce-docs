---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62e16848750ea151f64c8842a8f3fa67af0ef5071135a37237eef81894efe490
title: Preparing Digital Commerce API Caching
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-preparing-digital-commerce-api-caching.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-preparing-digital-commerce-api-caching.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b274725bd5f855945baac64da4bf93e983963077a0e1c05cbdcceaedd56f3133
products:
  - Industry Solutions
---
# Preparing Digital Commerce API Caching

This topic explains how to prepare to use Digital Commerce API Caching.

Perform the following steps:

1.  Navigate to the Vlocity Catalogs tab.

2.  Verify that you have a default price list identified as part of your Vlocity Catalogs/Categories. If you do not have a catalog configured, see [Create Product Catalogs](https://help.salesforce.com/s/articleView?id=ind.comms_create_sales_catalogs.htm). The catalog allows you to identify a subset of products from your shared catalog and make them accessible to the Digital Commerce APIs. Ensure that the items in the catalog are active.

3.  Navigate to the CMT Administration screen, then select **Cacheable API Jobs**. For more information about running the cacheable API jobs, see [Running Cacheable API Jobs](https://help.salesforce.com/s/articleView?id=ind.comms_running_cacheable_api_jobs.htm).

4.  Run the [Load API Metadata](https://help.salesforce.com/s/articleView?id=ind.comms_load_api_metadata.htm) job, which should only be run once after a new installation or a release upgrade. The job uploads any new metadata that may have been added to the release.

5.  Run the [Populate Cache Job](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-populate-cache-job.md), which initializes the CPQ API cache response.

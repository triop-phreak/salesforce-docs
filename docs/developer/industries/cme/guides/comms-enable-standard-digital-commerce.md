---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7975fffcfe371d5c323c68accc175895eaf3778140c3d47e2a5eac9f68f4667b
title: Enable Standard Digital Commerce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-enable-standard-digital-commerce.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-enable-standard-digital-commerce.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aeaf5616543976cb380cbc9ee3e5fc6232b2382211ab1deae3e69af9c81eb3b9
products:
  - Industry Solutions
---
# Enable Standard Digital Commerce

After upgrading to Winter '23 or later, you can enable Standard Digital Commerce. When you enable Standard Digital Commerce, the DC API response is curated from the Cache Product Catalog Definitions.

**note:** When you enable Standard Digital Commerce APIs, any pre-existing cache definitions are automatically cleared.

You also cannot run the following jobs under Cacheable API Jobs:

- Populate API cache.

- Create psuedo orders pool for basket APIs.

- Regenerate cached API records.

1.  From the App Launcher, find and select **Vlocity CMT Administration**

2.  Under the Custom Settings section, click **Enable Features**.

3.  Enable Standard Digital Commerce APIs and click **Enable**.

    When you enable Standard Digital Commerce APIs, Salesforce installs the standard pricing plan and clears any pre-existing cache definitions. Salesforce then displays a message confirming that Standard Digital Commerce was enabled.

4.  Under the Admin Console section of Vlocity CMT Administration, verify that you can see **Cache Catalog Product Definitions**.![Cache Catalog Product Definitions](https://developer.salesforce.com/docs/media/sdc_cache_catalog_product_def.png)

:::note
To clear old FFX records to manage storage limits, perform the following steps.

1.  From the App Launcher, find and select **Vlocity CMT Administration**.
2.  Under Admin Console, click **Cacheable API Jobs**.
3.  Click **Delete FFX Records**.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1922424000e4d61d814e9b64ca36916261f7c792d75cd3a54a25b4f3dcf77eec
title: Automate Feed Import of Active Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/active-merchandising/b2c-automating-feed-import-of-active-data.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-automating-feed-import-of-active-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ada848719ada98a4fef4f5b534e227dd2911f564d797d7eb5fcb719b2f09525b
products:
  - B2C Commerce
---
# Automate Feed Import of Active Data

Use the ImportActiveData pipelet to automate the import of active data feeds into an instance, either via a job or a pipeline.

If you are testing data on a Staging instance, sometimes you must import extra custom attributes not included in the Production instance for testing purposes. In this case, you must rebuild the product index after import. Incremental indexing doesn't automatically rebuild based on imported feed data.

If you are implementing feed import in an existing system, easily edit a copy of your existing product import pipelines to automate feed import. If you are creating a project, we recommend using the Simple Feed Integration project as a starting point for product and active data feeds. This project is available in the code library.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df8faabd7fc842207fc8e9fedbbb980f39ffc2c146fff6322e4a9d822054378e
title: Deploy Custom Function to Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-code-ext/guides/function/deploy-custom-function-overview.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/deploy-custom-function-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c7d1a714ce3a02bfcd551063e2b89dd1bfa1b835e1199ccd7da00aadfd49d5f
products:
  - Data 360
---
# Deploy Custom Function to Data 360

The deployment process packages your Python chunking function, its dependencies, and configuration into a `.zip` file, and then uploads it to Data 360. After deployment, your function appears as a chunking strategy option in the search index builder.

| Edition Table                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: **Developer**, **Enterprise**, **Performance**, and **Unlimited** Editions. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm&type=5). |

| User Permissions Needed                  |                                                        |
| ---------------------------------------- | ------------------------------------------------------ |
| To deploy a custom function to Data 360: | Permission set: <ul><li>Data Cloud Architect</li></ul> |

Select your preferred method to deploy your custom function.

- [Deploy a Custom Function to Data 360 Sandbox by Using CLI](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/deploy-custom-function-cli.md)
- [Deploy a Custom Function to Data 360 by Using UI](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/deploy-custom-function.md)

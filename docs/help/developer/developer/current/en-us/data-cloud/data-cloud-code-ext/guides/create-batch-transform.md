---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72d6ed782464c8326cdc5ed9f32bf31c50dc4e0e6560a9dbde6bbd40bb070686
title: Invoke Code Extension by Creating a Batch Data Transform
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-code-ext/guides/create-batch-transform.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/create-batch-transform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 982937618b38f35a7d9e83d36f6c72045c1ecab3582b52ba9b5072bccfdda17c
products:
  - Data 360
---
# Invoke Code Extension by Creating a Batch Data Transform

Invoke your code extension by creating a batch data transform that uses your deployed custom script.

| Edition Table                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: **Developer**, **Enterprise**, **Performance**, and **Unlimited** Editions. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm&type=5). |

| User Permissions Needed                                      |                                                                                                                                                                        |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| To invoke code extension by creating a batch data transform: | Permission set: <ul><li>Data Cloud Architect</li></ul> Permission: <ul><li>Create, Read, Update, and Delete on Data Custom Code Procedure Definitions object</li></ul> |

## Prerequisites

- [Deploy a Custom Script to Data 360 Sandbox by Using UI](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/deploy-custom-code.md).

## Steps to Invoke Code Extension by Creating a Batch Data Transform

1. In Data 360, on the Data Transforms tab, click **New**.

   If the Data Transforms tab isn’t visible, click **More** and select **Data Transforms**.

2. Select **Create From Code Extension**, and click **Next**.

   ![Create transform from code extension](https://developer.salesforce.com/docs/media/data-cloud-code-ext/create-transform-v2.png)

3. Enter these details.
   - **Data Transform Name:**
     A name for your batch transform.

   - **Data Transform API Name:**
     The API name can contain only underscores and alphanumeric characters. It must be unique, begin with a letter, and be no more than 40 characters. The name can’t include spaces, end with an underscore, or contain two consecutive underscores.

4. Select a code extension from the list of code extensions deployed in your org, and then save.

   If the code extension list is long, search for your code by name and select the code.

## Next Step

- [Run Code Extension by Running a Batch Data Transform](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/invoke.md)

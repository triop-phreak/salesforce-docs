---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 605af7fd4deecdbace14cbdf77e7667636a842991c4d3c5b89fc66f29a74180c
title: Use Custom Functions in Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-code-ext/guides/function/use-custom-function.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-custom-function.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 098aac88efc251f4d6600f21a80ef2048115ab4b7ec2e78cc2cd80d637c9ef2d
products:
  - Data 360
---
# Use Custom Functions in Data 360

Create custom chunking functions for the search index builder by using the Salesforce CLI, the code extension plugin, and the Data Custom Code Python SDK. In code extension, function runs are specific to search index chunking. Write and test your function locally, then deploy it to Data 360. When you create a search index with Advanced Setup, select your deployed function as the chunking strategy to control how content is split for search and AI retrieval.

The search index Advanced Setup offers built-in chunking strategies, such as section-aware chunking and passage extraction, that work well for many scenarios. A custom chunking function adds another option when you need to tailor chunk boundaries to your content or retrieval needs. For example, keep a product name with its specifications in one chunk so that retrievers and prompts have full context and retrieval-augmented generation (RAG) answers stay accurate.

Your function is a targeted chunking extension, not a full data processing job. It does not read from data lake objects (DLOs) or data model objects (DMOs) directly during runtime. During one search index run, Data 360 can invoke your function multiple times depending on batching, so design your logic to process each request independently.

The search index pipeline processes content in this sequence:

- Data 360 reads source content from selected DLOs, DMOs, or unstructured DMOs.
- Data 360 parses the source content into `SearchIndexChunkingV1DocElement` objects.
- Data 360 invokes your function and passes those objects in a `SearchIndexChunkingV1Request` payload.
- Your function returns chunk output in a `SearchIndexChunkingV1Response` payload, and Data 360 vectorizes and indexes those chunks.

| Edition Table                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: **Developer**, **Enterprise**, **Performance**, and **Unlimited** Editions. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm&type=5). |

| Permission Sets Needed               |                                                        |
| ------------------------------------ | ------------------------------------------------------ |
| To use custom functions in Data 360: | Permission set: <ul><li>Data Cloud Architect</li></ul> |

## Step 1: Set up Data 360 Environment

1. Make sure that you have access to a Data 360 org with appropriate permission sets.

2. Make sure that you have access to a Data 360 sandbox with appropriate permission sets. If you do not have a sandbox, create one. See [Create a Data 360 Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_create.htm&type=5).

## Step 2: Enable Code Extension in Feature Manager

1. Go to Data Cloud Setup.
2. Under Feature Management, click **Feature Manager**.
3. Click **Enable** next to Code Extension.
4. Agree to the terms of service, and then confirm that you want to enable code extension.

After the feature is enabled, the Code Extension tab appears in the UI. See [Enable Data 360 Features in Feature Manager](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&language=en_US&type=5).

## Step 3: Make Sure That Source Data Is Ready for Chunking

Confirm that the data sources you plan to use in the search index contain the content you want to chunk, for example, fields on a data model object. Your function receives only content that was successfully ingested and is readable by the search index pipeline from those configured sources.

## Step 4: Set Up Salesforce CLI for Custom Functions on Your Local Machine

Salesforce CLI with the code extension plugin and the Data Custom Code Python SDK work together as your local toolchain. Set up Salesforce CLI to develop, test, package, and deploy custom chunking functions locally, and then deploy them to Data 360 for execution. See [Set Up Salesforce CLI for Custom Functions](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/set-up-sdk-for-functions.md).

## Step 5: Write and Validate a Custom Chunking Function

Write your custom chunking logic in your preferred local development environment, and validate it with sample request payloads or in a Data 360 org. See [Write a Custom Chunking Function](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/write-custom-chunking-function.md) and [Considerations When Writing Custom Chunking Functions](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/considerations-when-writing-custom-function.md).

**note:** All code extension logs are written to the dedicated `DataCustomCodeLogs__dll` DLO in the default data space, regardless of which data space the code extension runs in. Data governance policies do not apply to the logs DLO, and any user with access to the logs DLO can view its contents. To prevent inadvertent exposure of sensitive information, ensure that your custom functions output only information that is appropriate for users with access to the logs DLO to see. Do not output personally identifiable information (PII), credentials, or other sensitive data to standard output (for example, Python `print()` statements or console logging).

## Step 6: Deploy Your Custom Function to Data 360 Sandbox

The deployment process uploads the deployment package to Data 360. Deploy by using the Salesforce CLI or the Code Extension UI. See [Deploy a Custom Function to Data 360 Sandbox by Using CLI](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/deploy-custom-function-cli.md) and [Deploy a Custom Function to Data 360 by Using UI](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/deploy-custom-function.md).

## Step 7: Check Deployment Status

Monitor your deployment to verify that it is successful and that your custom function is available for selection in the search index builder. See [Monitor Custom Function Deployments](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/monitor-custom-function-deployments.md).

## Step 8: Use the Custom Function in a Search Index

Create a search index with Advanced Setup, select the fields to chunk, set Chunking Strategy to Code Extension, and select your deployed function. See [Use a Custom Chunking Function in a Search Index](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-chunking-in-search-index.md).

## Step 9: Verify Chunking Results

After the search index run completes and the index reaches a Ready status, verify chunked output in Data Explorer or by using a retriever and Prompt Builder. See [Verify Custom Chunking Results](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/verify-chunking-results.md).

## Step 10: Monitor Custom Function Execution in Data 360 Sandbox

Review deployment status and logs in the sandbox to verify that chunking behaves as expected. If you find issues, return to Step 5 to modify and redeploy your function. See [Monitor Custom Function Deployments](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/monitor-custom-function-deployments.md), [Query Code Extension Logs by Using Query Editor](https://developer.salesforce.com/docs/data/data-cloud-code-ext/query-logs-queryeditor.md), and [Query Code Extension Logs by Using the Query API](https://developer.salesforce.com/docs/data/data-cloud-code-ext/query-logs-api.md).

## Step 11: Migrate Code Extension Components to Production Using a Data Kit

Use a DevOps data kit to migrate from sandbox to production in either of these ways:

- Move only the custom function deployment, and then create a new search index in production that uses that function.
- Move the search index, custom function deployment, and required dependencies together in one migration.

See [Migrate Custom Function to Production](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/migrate-custom-function-to-production.md).

## Step 12: Configure Named Credentials in Production for External Callouts

A data kit does not move named credentials. If your function calls an external service, retrieve and deploy the named credential and external credential to production and configure authentication values. See [Move Named Credentials from Sandbox to Production for Code Extension Callouts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/migrate-named-credentials-to-prod.md).

## Step 13: Use and Monitor the Search Index in Production

  In production, confirm that your migrated function deployment is available, create or update the search index to use Code Extension chunking with that function, and monitor search index job status and logs until you see a stable **Ready** status and expected chunk content. See [Use a Custom Chunking Function in a Search Index](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-chunking-in-search-index.md), [Verify Custom Chunking Results](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/verify-chunking-results.md), and [Monitor Custom Function Deployments](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/monitor-custom-function-deployments.md).

## See Also

- [Quick Start: Custom Chunking Function](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/quickstart-custom-chunking.md)
- [Code Extension in Data 360](https://developer.salesforce.com/docs/data/data-cloud-code-ext/use-custom-code.md)
- [Execute the Code Extension Workflow by Using Agentforce Vibes](https://developer.salesforce.com/docs/data/data-cloud-code-ext/use-agentforce-vibes-ide-code-extension.md)
- [Execute the Code Extension Workflow by Using Agentic Tools and Salesforce Skills](https://developer.salesforce.com/docs/data/data-cloud-code-ext/use-agentic-tools-code-extension.md)
- [_Salesforce Help_: Create a Vector Search Index with Advanced Setup](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&type=5)
- [_Salesforce Help_: Billing Considerations for Code Extension](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_code_extension.htm&type=5)

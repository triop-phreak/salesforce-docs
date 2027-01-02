---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29220b125a9affd1c9e16eea5da6b5ead742397bbb40b84bc5f18da004a32d84
title: Monitor Custom Function Deployments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-code-ext/guides/function/monitor-custom-function-deployments.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/monitor-custom-function-deployments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb3a6c8ce81e7a40a66beb845bb6c1a8582696b4d60c865404b7bf654c523579
products:
  - Data 360
---
# Monitor Custom Function Deployments

Review deployment information for your custom chunking function, including deployment status, configuration details, and deployment metadata.

| Edition Table                                                                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: **Developer**, **Enterprise**, **Performance**, and **Unlimited** Editions. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm&type=5). |

| Permission Sets Needed                               |                                                        |
| ---------------------------------------------------- | ------------------------------------------------------ |
| To monitor a custom function deployment in Data 360: | Permission set: <ul><li>Data Cloud Architect</li></ul> |

## Deployment Details

1. Go to Data Cloud Setup. Under Developer Tools, select **Code Extension**.

2. Click the deployment name for your custom function.

3. Click the **Details** tab and review deployment metadata and configuration.

   The Details tab displays the following information for your deployment.

   | Field                   | Description                                                           |
   | ----------------------- | --------------------------------------------------------------------- |
   | **Deployment Name**     | The name of the deployment                                            |
   | **Deployment API Name** | The unique API name used to reference the deployment programmatically |
   | **Deployed On**         | The date and time when deployment completed                           |
   | **Compute Size**        | The compute resources allocated for the deployment                    |
   | **Description**         | A summary of what the deployed function does                          |
   | **Deployed By**         | The user or process that performed the deployment                     |
   | **Deployment Status**   | The current status of the deployment, for example, Deployed           |
   | **Code Type**           | An indication that the deployment is a Function                       |

4. After you review deployment details, check search index job status in Data 360 for runs that use your function.

## See Also

- [Query Code Extension Logs by Using Query Editor](https://developer.salesforce.com/docs/data/data-cloud-code-ext/query-logs-queryeditor.md)
- [Query Code Extension Logs by Using the Query API](https://developer.salesforce.com/docs/data/data-cloud-code-ext/query-logs-api.md)

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a476b282830183b12a1e9e773acc5dbff0741e68f95219c49f4fc5697990ee7
title: Output Your Salesforce Data Pipelines Data to Azure Data Lake (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_data_pipelines_integrate_azure_data_lake_output_connection_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_pipelines_integrate_azure_data_lake_output_connection_ga.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f56a29a786d8ff58b24ec7eee1f962b167b76791824f7edd75e9e73697c12b5
description: Write your data from Salesforce Data Pipelines into Microsoft’s Azure Data Lake with the Azure Data Lake output connector. Write recipe output datasets as one or more .csv files to your data lake, improving your overall business processes with better data. For example, you can output processed and transformed customer service data to help your team improve customer satisfaction. This feature is now generally available.
products:
  - Cross Cloud
release: "262"
---
# Output Your Salesforce Data Pipelines Data to Azure Data Lake (Generally Available)

Write your data from Salesforce Data Pipelines into Microsoft’s Azure Data Lake with the Azure Data Lake output connector. Write recipe output datasets as one or more .csv files to your data lake, improving your overall business processes with better data. For example, you can output processed and transformed customer service data to help your team improve customer satisfaction. This feature is now generally available.

**Where:** This change applies to Salesforce Data Pipelines in Lightning Experience and Salesforce Classic. Salesforce Data Pipelines is available for an extra cost in Enterprise, Performance, and Unlimited editions.

**How:** In Data Manager, create an Azure Data Lake output connection.

![The Azure Data Lake output connector in the Create connector window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_bi_integrate_azure_output_connection.png)

In your Data Prep recipe, for your output node, write to an **Output Connection** and select your Azure Data Lake connection name.

![The Output Connection with the Azure Data Lake connection name for the output node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_bi_integrate_write_to_output_connection.png)

#### See Also

- [_Salesforce Help_: Azure Data Lake Output Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_output_azure_data_lake.htm&language=en_US)
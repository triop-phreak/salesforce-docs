---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd5aaa292d89187577c5940908e15802da2d77726922688aa4c3b431845a8524
title: Output Your CRM Analytics Data to Azure Data Lake (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_bi_integrate_azure_data_lake_output_connection_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_azure_data_lake_output_connection_ga.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 552fc7a74f75f8087cb0c4977fff4cdfbdb19b803fd580111f831f25df0578d8
description: Write your data from CRM Analytics into Microsoft’s Azure Data Lake with the Azure Data Lake output connector. Write recipe output datasets as one or more .csv files to your data lake, improving your overall business processes with better data. For example, you can output processed and transformed customer service data to help your team improve customer satisfaction. This feature is now generally available.
products:
  - Cross Cloud
release: "262"
---
# Output Your CRM Analytics Data to Azure Data Lake (Generally Available)

Write your data from CRM Analytics into Microsoft’s Azure Data Lake with the Azure Data Lake output connector. Write recipe output datasets as one or more .csv files to your data lake, improving your overall business processes with better data. For example, you can output processed and transformed customer service data to help your team improve customer satisfaction. This feature is now generally available.

**Where:** This change applies to CRM Analytics in Lightning Experience and Salesforce Classic. CRM Analytics is available for an extra cost in Enterprise, Performance, and Unlimited editions.

**How:** In Data Manager, create an Azure Data Lake output connection.

![The Azure Data Lake output connector in the Create connector window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_bi_integrate_azure_output_connection.png)

In your Data Prep recipe, for your output node, write to an **Output Connection** and select your Azure Data Lake connection name.

![The Output Connection with the Azure Data Lake connection name for the output node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_bi_integrate_write_to_output_connection.png)

#### See Also

- [_Salesforce Help_: Azure Data Lake Output Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_azure_data_lake.htm&language=en_US)
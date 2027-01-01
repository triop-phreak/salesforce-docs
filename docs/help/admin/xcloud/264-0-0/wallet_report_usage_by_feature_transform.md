---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 691f3df63ed2129eab0e454b32444c953fab9743bc04536e3e060d20aa49e430
title: Display User-Friendly Feature Names in Your Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_report_usage_by_feature_transform.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_report_usage_by_feature_transform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16c22dfd98599e6c453f5865f83150813876181bc5bceef94d45569ed4bb800b
description: To increase readability of your Digital Wallet feature report, you can swap cryptic Feature Developer (API) Names for the customer-facing feature name. You accomplish this goal by creating a batch data transform that maps the feature developer name to the user-friendly provisioned feature name.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Display User-Friendly Feature Names in Your Report

To increase readability of your Digital Wallet feature report, you can swap cryptic Feature Developer (API) Names for the customer-facing feature name. You accomplish this goal by creating a batch data transform that maps the feature developer name to the user-friendly provisioned feature name.

Before you begin, be sure that the TenantEnrichedUsageEvent and ProvisionedFeature data lake objects (DLOs) are added to your data space.

1. Add the following DLOs to your Data Space:
    1. TenantEnrichedUsageEvent
    2. ProvisionedFeature
2. Map the the two DLOs above to two separate [Data Model Objects (DMOs)](https://help.salesforce.com/s/articleView?id=data.c360_a_map_custom_data_model_objects.htm&type=5&language=en_US). Give each DMO the same name as its DLO.
3. Create a [Batch Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_create.htm&language=en_US&type=5) for Data Model Objects. On the Add Data Input screen, select the TenantEnrichedUsageEvent DMO.
4. In your Data Transform, [join](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_join.htm&type=5&language=en_US) the TenantEnrichedUsageEvent DMO with the ProvisionedFeature DMO.
5. On your new Join Node, add the following Join Key:
    
    1. Under TenantEnrichedUsageEventFeature, type Feature Developer Name.
    2. Under ProvisionedFeature, type Feature Name.
    
    ![Data transform showing the join keys](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-feature-report-join-key-2025-03-17.png)
6. Back on the Data Transform canvas, add any other data points you have available in Data Cloud for a more robust report.
7. Create a [new DMO as an output](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_output_node_dmo.htm&type=5&language=en_US) of the Data Transform. Salesforce recommends naming the DMO "Consumption By Feature" or something similar.

## Create a report

1. Create a [new report](https://help.salesforce.com/s/articleView?id=analytics.reports_build_lex.htm&type=5&language=en_US).
2. For the Category, select Data Cloud.
3. From the list of available report types, DMO created above as the output DMO from your data transform.
4. In your report, add columns, filters, and so on, based on what usage you’d like to view. To view data on feature usage, make sure Feature Developer Name and Display Name are selected.
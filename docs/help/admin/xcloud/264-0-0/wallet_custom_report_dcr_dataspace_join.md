---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0220944cc3ad24277026fb70dd4c4382cf897c9b8920d7280c7728c0e54a35e
title: Create a Report on Usage by Data Space Using Our DLOs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_custom_report_dcr_dataspace_join.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_dcr_dataspace_join.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8bf3252868422c3801e8bc9109effc3b868a36531f44bd507fa13f99ae282cc
description: Build a Data 360 report that breaks down consumption by data space by joining the TenantEnrichedUsageEvent and TenantUsageAttrDetail data lake objects (DLOs).
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Create a Report on Usage by Data Space Using Our DLOs

Build a Data 360 report that breaks down consumption by data space by joining the TenantEnrichedUsageEvent and TenantUsageAttrDetail data lake objects (DLOs).

Before you begin, be sure that the TenantUsageAttrDetail and TenantEnrichedUsageEvent DLOs are added to a data space.

The Data Space API field in the TenantUsageAttrDetail DLO captures the data space name. You can filter and group the report to show a breakdown of the credits consumed by data space.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_note.png)

Note Data space attribution is only available for usage types related to data space aware features. See Salesforce Help: [Data Space References in Standard Consumption Tags](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_data_space_attribution.htm&language=en_US) for usage types that can be grouped and filtered by data space.

1. From the App Launcher, select **Data Cloud**.
2. From Semantic Layer, click **New Model**, select **Start with a New Model**, then click **Next**.
    1. (Optional) Select the data space that contains the Digital Wallet objects, then select **Data Lake Objects**.
    2. Select the TenantUsageAttrDetail and TenantEnrichedUsageEvent DLOs, then click **Next**.
    3. Name the Semantic Model, then click **Create**.
3. Create a relationship between the two DLOs and join them on the Tenant Usage Billing Event ID field for both DLOs.
    1. Click TenantEnrichedUsageEvent, then drag the **+** icon to connect the two objects.
    2. Under Select Matching Data Object fields, click **+**, then find and select **Tenant Billing Usage Event Id** for both DLOs.
        
        ![In the Semantic Model Builder, shows the DLOs joined on the Tenant Billing Usage Event Id.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-ds-attrib-join-dlos.png)
    3. Click **Add**, then click **Apply**.
4. Now, you can build your report based on this new semantic model.
    1. In Data 360, go to Reports, then click **New Report**.
    2. For Category, click **Semantic Data Models**, then select the model you created.
    3. Click **Start Report**.
    4. For Group Rows, find and select **Data Space API Name**.
    5. For Columns, select **Units Consumed**.
    6. Save and run the report.
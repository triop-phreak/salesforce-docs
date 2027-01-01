---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51a1c72c8e95660a5758f480481d916406b92702dbbcfbe1fff9f6f51c7d3022
title: Install and Deploy the Service Cloud Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pfs_install_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pfs_install_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7f0e4b2bc5f31dea4543a59eed9b5ff74da9841539346b89cae6b90ae7f6121
description: The Service data kit includes the Service data bundle and provides the necessary data streams and data mappings for Proactive Asset Service.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Install and Deploy the Service Cloud Data Kit

The Service data kit includes the Service data bundle and provides the necessary data streams and data mappings for Proactive Asset Service.

## Populate Custom Fields

The Asset Health Score calculation requires these Data Model Objects (DMO) fields to be populated:

- Asset
    - Asset ID (text)
    - Product (text)
    - Install Date Time (datetime)
    - Total Usage (number)
    - Total Usage Unit of Measure (text)
- WorkOrder
    - Asset (text)
    - End Date Time (datetime)
    - Is Generated From Maintenance Plan (text)
- Product
    - Product ID (text)
    - Expected Lifespan (number)
    - Expected Lifespan Unit of Measure (text)
    - Expected Lifetime Usage (number)
    - Expected Lifetime Usage Unit of Measure (text)

In Setup, populate those DMO fields. Some fields are populated using the [Salesforce CRM Connector](https://help.salesforce.com/s/articleView?id=xcloud.pfs_data_cloud_connect.htm&type=5&language=en_US). Populate the fields using [Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-ingestion-api.html) or create the corresponding custom fields.

To create the fields, go to Object Manager, and then Fields and Relationships in the CRM Asset and Product objects:

- Asset
    - Field Name = TotalUsage, Data Type = number
    - Field Name = TotalUsageUOM, Data Type = text
- Product
    - Field Name = ExpectedLifespan, Data Type = number
    - Field Name = ExpectedLifespanUOM, Data Type = text
    - Field Name = ExpectedLifetimeUsage, Data Type = number
    - Field Name = ExpectedLifetimeUsageUOM, Data Type = text

## Install the Service Data Kit

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-connected_assets-264-0-0-production-enus/cce7f858-3c95-414b-b30a-1a2b1cce011f/images/icon_important.png)

Important If you already have the Service data kit installed, reinstall it to ensure that it’s up to date. Upgrading the data kit is necessary to access the latest enhancements to Proactive Asset Service.

1. Click the Setup gear icon and then select **Data Cloud Setup**.
2. Under Configuration, select **Salesforce CRM**.
3. Find the Service Cloud bundle, and click the menu button on the right. Select **Install**.
4. In the Package Install flow, follow the standard process for installing a package.
5. To upgrade the Service data kit, navigate to the Service Cloud bundle, click the menu button on the right, and select Upgrade.

To view the data kit details, go to Data Cloud Setup. Under Tools, select **Data Kits** and then click **ServiceDK**.

The data kit creates three bundles to deploy data streams.

- Service data bundle, which deploys over 20 data streams
- Field Service Related data bundle, which deploys over 4 data streams
- Field Service Core data bundle, which deploys over 10 data streams

## Set Up Service Data in Data Cloud

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-connected_assets-264-0-0-production-enus/cce7f858-3c95-414b-b30a-1a2b1cce011f/images/icon_important.png)

Important

The Data Cloud Salesforce Connector permission requires Read and View access to the objects and fields in the Field Service Related and Field Service Core bundle to create the data streams successfully. Refer to [Enable Object and Field Permissions to Access Salesforce CRM in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&type=5&language=en_US) for details on how to grant access. A bundle is displayed to create a data stream if at least the hero entity has the Read and View permission. The hero entities for the Field Service Core and the Field Service Related bundles are Asset and Product, respectively.

To set up Service data in Data Cloud:

1. From the App Launcher, find and open Data Cloud.
2. In Data Cloud, go to the Data Streams tab and click **New**.
3. Select the Salesforce CRM connected data source and click **Next**.
4. Select your connected Salesforce org.
    
    If you have only one Salesforce org connected to Data Cloud, it’s selected by default.
5. Select **Data Bundles**, then select the Service data bundle, and click **Next**.
6. Select the default data space and click **Next**.
    
    The installed objects and fields are displayed. Don’t remove the data objects, fields, or mappings because Proactive Asset Service relies on the standard installation to populate the dashboards correctly.
    
    To deploy the Field Service Related or the Field Service Core bundles, check the Asset TotalUsage\* and Product ExpectedLife\* fields previously populated. If the data stream was created without the custom fields, click the data stream, click **Add** Source Fields, check the fields, and save and close.
7. Click **Deploy**
    
    The Data Streams tab displays the progress. When the data streams show an Active status, you’re ready to continue. Repeat steps 1 through 7 for the Field Service Related and Field Service Core data bundles.

## Map the Custom Fields

Manually map the custom fields to the corresponding DMO fields. Go to Data Cloud and then Data Stream. Click each data stream listed. Click Review under Data Mapping, map the fields listed, and save and close the mapping.

## Create the Calculated Insights

1. In Data Cloud, go to the Calculated Insights tab and click New.
2. Select the default Data Space, select Create from a Data Kit, click Next.
3. Publish the Calculated Insights in this order keeping the names (don’t change the CI name).
    - NumberOfRepairsInLast180Days
    - AssetAgeKPI, TotalUsageKPI, RecentRepairsKPI
    - AssetHealthScore, AssetHealthScore\_CRM

For additional information, see [Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm&type=5&language=en_US).
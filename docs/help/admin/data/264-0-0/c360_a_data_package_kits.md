---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76f08e24a936aac1a39084e271752543314f68055b78b3be7bde1f186310b044
title: Data Kits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_package_kits.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aad2e882573d3c9449197da3062fec4fc78b8a706fefab4049b4b90a98551a85
description: Use a data kit in Data 360 to streamline package creation and installation. You can manage all packageable Data 360 features in the data kit. You can create data stream bundles and also include data model customization and relationships.
products:
  - Data 360
release: "264"
---
# Data Kits

Use a data kit in Data 360 to streamline package creation and installation. You can manage all packageable Data 360 features in the data kit. You can create data stream bundles and also include data model customization and relationships.

Watch this video to see how you can create and upload a data kit.

A data kit wraps around all the packageable Data 360 metadata so that you can create and deploy complete solutions on Data 360.

## Types of Data Kits

Data 360 provides two types of data kits to deploy your metadata and process definitions. Choosing the right data kit depends on your use case and deployment environment. Use the guidelines to determine the best option for your needs.

- Standard Data Kit: Create a standard data kit to package and share your Data 360 features and solutions with customers. You can create the data kit from the default data space and deploy it to any data space in the target org. With a standard data kit, you can distribute Data 360 solutions tailored to your customers' needs.
- DevOps Data Kit: Use a DevOps data kit to migrate Data 360 metadata from a sandbox org to a production org, but not to package Data 360 metadata. You can create the DevOps data kit from any data space, but you deploy it to the same data space in the target org. With DevOps data kit, you can maintain consistency in your metadata management processes.

## Workflow for Data Kits in Managed Packages

- Create a data stream to package in the data kit.
- Create a data kit from Data 360.
- Select and add the data streams and data stream definitions in the data kit package.
- Define the deployment sequence for data kit components.
- Upload the data kit package in Data 360.
- Publish the data kit in Package Manager.
- Create a package in Package Manager with the data kit.
- Install the created package in a Salesforce org.

After you deploy the packaged data stream, the relationships included in the package are mapped automatically.

## Additional Resources

To learn more about this topic, review the associated Trailhead content.

![Trailhead icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_trailhead_alt.png)[Packaging and Data Kits in Data 360](https://trailhead.salesforce.com/content/learn/modules/packaging-and-data-kits-in-salesforce-cdp)

![Graphic divider](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Comms_DC_Divider_tan.png)

- **[Considerations for Data Kits in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_datakit_consideration.htm&release=264.0.0&type=5)**  
    Review these considerations for data kit creation, publishing, and deployment to ensure successful implementation and avoid common issues.
- **[Create and Publish a Standard Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_bundle_package_kits.htm&release=264.0.0&type=5)**  
    Streamline package creation and the installation experience for Data 360 objects by wrapping together the metadata and relationships into a standard data kit. Use a Developer Edition org that supports managed packages to create and publish a standard data kit. Use a DevOps data kit to migrate metadata across orgs.
- **[Add a Data Kit to a Package](https://help.salesforce.com/s/articleView?id=data.c360_a_publish_package_kit.htm&release=264.0.0&type=5)**  
    After creating and publishing your data kit in Data 360 source org, add the data kit to a package and upload it using Package Manager in your Salesforce org.
- **[Deploy Data Kit Components in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_deploy_data_kit_components.htm&release=264.0.0&type=5)**  
    After you create and install a standard data kit in a managed package, you can deploy package components such as data streams, batch data transforms, calculated insights, and data graphs from Data 360 with Package Manager in your target org.
- **[Update a Data Kit in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_update_a_data_kit_in_customer_data_platform.htm&release=264.0.0&type=5)**  
    You can update an existing data kit when you modify Salesforce CRM and B2C Commerce data streams, data models, mappings, and relationships. You can also retrieve and deploy the updated data kit from Data 360 with Package Manager in your Salesforce org.
- **[Uninstall a Deployed Data Kit in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_uninstall_data_kit.htm&release=264.0.0&type=5)**  
    Removing unused or outdated data kits keeps your org organized and efficient. To uninstall a data kit deployed from a managed package, first undeploy the deployed data kit components and their dependencies from all data spaces. Then, uninstall the managed package.
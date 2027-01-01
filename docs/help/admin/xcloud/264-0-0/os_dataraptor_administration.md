---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81d06e4b699e1e26609a6f2af5b2db4453a248192e3a7d4432c0c55e2df7446e
title: Omnistudio Data Mapper Administration (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_dataraptor_administration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_administration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d625a22ed6530ec21030a555ba90af714e6cfa2e69fbaf0e513f042ab79bc898
description: For the managed package runtime, Data Mappers have additional caching, security, batch, and debug settings. You can also export and deploy Data Mappers.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Data Mapper Administration (Managed Package)

For the managed package runtime, Data Mappers have additional caching, security, batch, and debug settings. You can also export and deploy Data Mappers.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Metadata and Data Caching

Data Mapper metadata is cached for better performance if you allocate space in the VlocityMetadata cache partition. You can configure data caching on the Options tab of Data Mapper Extracts, Turbo Extracts, and Transforms. Data Mapper data is cached if an Integration Procedure that uses caching invokes it. See [Cache for Omnistudio Data Mappers (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_cache_for_dataraptors_and_integration_procedures.htm&release=264.0.0&type=5 "For the managed package runtime, Omnistudio offers multiple caching options to improve performance and minimize unnecessary data processing in Data Mappers. The two primary user-configurable caching types are Org Cache and Session Cache, which are available in the Data Mapper designer. These caching mechanisms are part of the Salesforce Platform Cache and are implemented through Vlocity Cache in Omnistudio with managed package runtime. Each serves a distinct purpose and comes with specific configuration considerations.").

## Data Mapper Security

Security settings control a user's ability to run Data Mappers and cache data. See [Security for Omnistudio Data Mappers and Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_security_for_dataraptors_and_integration_procedures.htm&release=264.0.0&type=5 "For the managed package runtime, you can control access to Data Mappers and Integration Procedures using settings that reference Sharing Settings and Sharing Sets or Profiles and Permission Sets.").

## Access Data Mapper Configuration Settings

To configure a Data Mapper to run in batch mode in Salesforce Classic:

## Data Mapper Batch, Apex, and Debug Settings

Configuration settings are as follows:

- **Batch Size**: The number of records processed per batch transaction.
- **Process Now Threshold**: Number of records processed immediately (between 0-199).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    To configure a Data Mapper to run in batch mode, set the **Process Now Threshold** value to -1.
- **Preprocessor Class Name**: Adapter Apex class that implements the IDRPreprocess Apex interface. Used for transforming data before it’s inserted into an Interface Object.
- **Delete on Success**: Deletes the Interface Object records on success (meaning that all steps executed without throwing errors). To make troubleshooting easier, disable while debugging.
- **Process Super Bulk**: Use batch Apex for processing. Prevents exceeding Salesforce governor limits for complex Interface Objects.
- **Ignore Errors**: Ignores all errors during processing.

## DataPacks for Export and Deployment of Data Mappers

To copy Data Mappers from one org to another, you export them as data packs, which can then be deployed. To import or export a Data Mapper, go to the Data Mapper tab and choose **Import** in the tab header or **Export** in the Data Mapper's dropdown.

When you export a Data Mapper, Omnistudio creates a data pack (which is a JSON file) in your browser's download directory. To deploy the exported Data Mapper to the target org, copy the file to an accessible location and import it. After you import a Data Mapper, you must activate it to be able to run it.
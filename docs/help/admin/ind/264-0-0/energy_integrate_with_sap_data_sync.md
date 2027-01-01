---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2071dc209e44b88060645c55799fb949798e02cc52108299b5f779b34aeaccae
title: Integrate with SAP IS-U (Master Data Synchronization)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_integrate_with_sap_data_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_integrate_with_sap_data_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2d12a39a403ebf136294da4c08d588f98a82c46bba5e98d3ed44b6ce59b5973
description: Integrate your legacy systems with the Energy & Utilities Contact Center Console. Master Data Sync implements a scheduled upload of Premises, Service Point and Assets (Inventory Items) updates from SAP to Salesforce.
products:
  - Energy and Utilities
release: "264"
---
# Integrate with SAP IS-U (Master Data Synchronization)

Integrate your legacy systems with the Energy & Utilities Contact Center Console. Master Data Sync implements a scheduled upload of Premises, Service Point and Assets (Inventory Items) updates from SAP to Salesforce.

Before You Begin

- [Set Up the Energy & Utilities Contact Center Console Application](https://help.salesforce.com/s/articleView?id=ind.energy_t_get_started_with_energyutilities_contact_centerconsole_283385.htm&release=264.0.0&type=5 "Setting up Energy & Utilities Contact Center Console requires that you configure your Salesforce Org, download and deploy Console components, and configure permissions.").

SAP ISU, even when integrated with Salesforce, is still expected to be the master for some data including premises, service points and inventory items, which means that records will be added to SAP ISU for these objects on a regular basis and will need to be updated in Salesforce periodically. For example, new premises can be added for new houses that were built and these premises must exist in Salesforce as well for some processes to correctly function, for example a move in process.

Master Data Sync supports use cases that deal directly or indirectly with premises, service points or inventory items, including Move In, Transfer Service, and many other uses.

- Master Data Sync assumes that an initial data migration has been done. Master Data Sync only handles updates, it is not intended to migrate data.
- Master Data Sync does not provide a 2-way sync. It uploads new records into Salesforce.

To add Master Data Sync SAP IS-U integration to your Salesforce org:

1. Visit the [Salesforce Industries Process Library](https://github.com/salesforce-industries-process-library/energy-utilities-cloud-integration-api-suite).
2. Download and install the following process from the Energy and Utilities Cloud Integration API Suite:
    
    - SAP Data Sync
    
    See [Downloading and Installing Processes](https://help.salesforce.com/s/articleView?id=ind.process_lib_downloading_and_installing_processes_33976.htm&type=5&language=en_US) for more information on how to install the business process.
3. Import the metadata ZIP file to your org using IDX Workbench.
4. To connect to the billing system, create a [Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&type=5&language=en_US) named SAPConnector and point the Named Credential to the billing system in case a direct connection is used or to an integration layer if used.

Apex Trigger

The trigger provides a convenient method to automatically start the data update in Vlocity once records are loaded into the interface object by firing up the Data Mapper that loads the data. If the trigger is not created, the user can activate the DR manually, via API or any other way that a DR can be triggered.

This Apex trigger is optional.

To create the trigger, follow these steps:

- Go to Setup.
- Click **Object Manager**.
- Click **Interface SAP ISU Premises Master Data**
- Create a new trigger and copy this code into the trigger:
    
    ```java
    trigger InterfaceSAPISUPremisesMasterData on Interface_SAPISU_PremisesMasterData__c (after insert) {
        if(Trigger.isAfter){
            if(Trigger.isInsert){
                vlocity_cmt.DRGlobal.triggerHandler(Trigger.New);
            }
        }
    }
    ```

Steps for Bulk Data Upload

Once the org is set up and the logged in user has access to create/edit the data in the Interface Object Interface SAP ISU Premises Master Data, the data needs to be pushed to this object by mapping the required fields. There are multiple methods through which the data can be moved into Salesforce such as with the Data Loader.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note The data should contain new or updated records i.e. records that were added or modified in the source system since the last time data was pulled for sync.

Following are the fields of the Interface Object which should be used to map with the Master Data. This object needs to be manually created in the org, it is not included.

![Interface Object fields mapped to Master Data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/engy_-_interface_object_mapping.png)

After the data is pushed with mapped fields to the Interface object the ApexTrigger will get triggered and the Apex jobs will run. These jobs are batch apex jobs which can be tracked under 'Apex Jobs' in Salesforce org. This will initiate the Data Mapper 'VPL-SAPISUPremiseMasterData-ENGY-104-1' to load the data into the following Domain objects.

- Premises
- Service Point
- Inventory Item

Once the Apex Job is successful, the data will be loaded into the main objects with the required fields filled.

Package Components

The process package includes these components:

Data Mapper Documents Apex Trigger Custom Object

- Interface SAP ISU Premises Master Data

- InterfacePremiseTechnicalMasterData

- Master Data Sync - VPL Documentation - Mapping Reference

- VPL-SAPISUPremiseMasterData-ENGY-104-1
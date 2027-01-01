---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 265b896121ff822e54c8bb4b9b154fce2c5ad9915fa36e43c2386965ffc53074
title: Consumer Goods Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_acccloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_acccloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24808224e87c4d1b6edc5360acd8baa9df27a47c0dd212a7c37607d5bde79377
description: This section lists the features and functionality of the Consumer Goods Cloud offline mobile app framework.
products:
  - Consumer Goods
release: "264"
---
# Consumer Goods Cloud

This section lists the features and functionality of the Consumer Goods Cloud offline mobile app framework.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

- **[Adding a Check on Consumer Goods Cloud-Generated Datasources](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_addingcheck.htm&release=264.0.0&type=5)**  
    Consumer Goods Cloud mobile framework automatically adds an IsDeleted condition to all the modeled data sources. This helps in filtering the deleted records in the Consumer Goods Cloud-generated data sources. This process improves the implementation time of the Consumer Goods Cloud offline mobile app.
- **[Application Error Messages](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_applicationerror.htm&release=264.0.0&type=5)**  
    Read error messages from the Sync Configurator page to analyze an issue specific to a device.
- **[Application Log Files](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_applicationlog.htm&release=264.0.0&type=5)**  
    You can analyze an issue specific to a device by viewing the log files from the Consumer Goods Cloud offline mobile app.
- **[Bulk Mode for Named Fetch Trees](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_bulkmode.htm&release=264.0.0&type=5)**  
    Bulk mode allows you to request for the download of multiple named fetch trees. Bulk downloads take lesser time to fetch NFTs as multiple NFT requests are downloaded in a single request.
- **[Database Encryption on Mobile Device](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_databaseencryption.htm&release=264.0.0&type=5)**  
    Consumer Goods Cloud mobile framework supports the encryption of database on the mobile devices.
- **[DataSource Adaptions for Timezone Handling](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_datasourceadaptions.htm&release=264.0.0&type=5)**  
    Because of timezone handling changes, the Consumer Goods Cloud Mobile App Framework considers the baseType of a property to initiate conversion of DataSource UTC value to an ANSI date.
- **[DeviceManager.isOnlineAsync()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_devicemanager_isonline.htm&release=264.0.0&type=5)**  
    Verifies whether the mobile device running the Consumer Goods Cloud mobile app is connected to the internet.
- **[Direct Download of Attachments](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_directdownload.htm&release=264.0.0&type=5)**  
    Consumer Goods Cloud Mobile App Framework supports the direct download of mandatory attachments on a mobile device. The mandatory attachments are downloaded automatically during Initial Sync or First Sync of the Day.
- **[executePromptTemplateAsync()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_executeprompttemplateasync.htm&release=264.0.0&type=5)**  
    Sends a REST request to the Einstein Prompt Template service to generate prompt text asynchronously using a specific prompt template.
- **[First Sync of the Day](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_firstsync.htm&release=264.0.0&type=5)**  
    Consumer Goods Cloud Mobile App Framework supports the cleanup of unwanted data that gets stored on a device.
- **[Facade](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_parent.htm&release=264.0.0&type=5)**  
    The facade acts as an interface between the proxies and the application.
- **[getSfNotReceivedCountAsync(nftNameArray)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_getsfnotreceived.htm&release=264.0.0&type=5)**  
    Verifies the state of the named fetch trees (NFTs) in an array and returns a promise with the count of the NFTs pending download.
- **[Header Line Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_header_line_control.htm&release=264.0.0&type=5)**  
    HeaderLine control is a global control that is similar to a page header. It’s a page-level element and is rendered directly by the page. Only one HeaderLine control is supported per page. The page ignores additionally defined header lines. The control contains search fields from lists and various search buttons. The HeaderLine control doesn’t support editability and accessibility rights by itself but the rights are supported by the controls within it.
- **[LinkedEntityAttributeName Attribute](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_linkedentity.htm&release=264.0.0&type=5)**  
    The Salesforce Datasource contracts use the linkedEntityAttributeName attribute to support Salesforce files.
- **[Log Settings Tab in the Mobile App](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_logsettingstab.htm&release=264.0.0&type=5)**  
    The Log Settings tab in the mobile app debug screen—launched by tapping three times—displays log-specific fields for the mobile device.
- **[Migrate Delivery of Framework Contracts to RTAs](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_migratedelivery.htm&release=264.0.0&type=5)**  
    The Consumer Goods Cloud Mobile App Framework transforms framework-specific contracts to runtime artifacts.
- **[Parsing URI Scheme (Android and iOS)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_parsingurischeme.htm&release=264.0.0&type=5)**  
    To eliminate manual entry when logging in to the Consumer Goods Cloud offline mobile app, tap the link in the email attachment or use the QR code that contains the link. The consumer key, the call back URL, and the optional My Domain ID are parsed from the URI and takes you directly to the login page.
- **[ProfilePicture.getPictureUrlAsync()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_profilepic.htm&release=264.0.0&type=5)**  
    This method returns the user profile picture as an HTML data URL.
- **[PeripheralManager](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_peripheralmanager.htm&release=264.0.0&type=5)**  
    Identifies the type of Bluetooth device that is connected to the Consumer Goods offline mobile app device.
- **[RemoteCalls.remoteApiCallAsync](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_remotecall.htm&release=264.0.0&type=5)**  
    Initiates remote calls to Salesforce and consumes the response from it. You can configure or customize business logic contracts in Visual Studio Code based Modeler to invoke `remoteApiCallAsync` with request payload. These APIs are governed by Apex REST API limits and support only JSON format response.
- **[Set Agent Context](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_setagentcontextasync.htm&release=264.0.0&type=5)**  
    Updates the context of an active Agentforce session dynamically as users move between screens, ‌such as, from an Account detail page to Visits or Orders.
- **[Trace Mode](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_tracemode.htm&release=264.0.0&type=5)**  
    Admins can use the Trace Mode feature to trigger a backend request to trace information related to a specific remote device. This feature helps to analyze and support an issue with the device.
- **[Use Advanced Search](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_useadvancedsearch.htm&release=264.0.0&type=5)**  
    Advanced search is a database search that allows for a more detailed search than the standard text-based quick search. Quick search searches predefined fields of the list items and compares their values to the search term, whereas, an advanced search helps define search operators and values. This feature enables the user to search for values greater than a given value or different from a given value.
- **[User Interface Changes During Synchronization Process](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_userinterfacechanges.htm&release=264.0.0&type=5)**  
    The Sync screen enables you to view the progress of different synchronization types step by step. After the synchronization process is initiated, user interaction is blocked until the synchronization completes.
- **[Utils](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_acc_cloud_utils_fr_acc_cloud.htm&release=264.0.0&type=5)**  
    Utils is a class of the Framework API.
- **[VoiceManager::launchSpeechToTextAsync](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_voicemanager_launchsttasync.htm&release=264.0.0&type=5)**  
    Launches the Speech-to-Text user interface in the mobile app allowing users to start speech recognition manually.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6cea5b4d6f9daf6a643163474513194d0ebecd5a35cb8e10ea79419eca559a3
title: Facade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e0209dba7c30506eb6ed897af73a38d63aa5653192b1e4e6972485ff949b93c
description: The facade acts as an interface between the proxies and the application.
products:
  - Consumer Goods
release: "264"
---
# Facade

The facade acts as an interface between the proxies and the application.

- **[Facade.isAgentForceAvailable()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_isagentforceavailable.htm&release=264.0.0&type=5)**  
    Verifies whether Agentforce is available to use in the Consumer Goods Cloud mobile app.
- **[Facade.getBatchSfOnDemandDataAvailabilityAsync()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_facade.htm&release=264.0.0&type=5)**  
    Looks for all the Named Fetch Trees within a BatchNftRequest object. Verifies whether the NFTs are available, downloaded, or pending download.
- **[Facade.getLastFirstSyncOfDayTimestampAsync()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_facadegetlastfirst.htm&release=264.0.0&type=5)**  
    Consumer Goods Cloud Mobile App Framework provides a method, Facade.getLastFirstSyncOfDayTimestampAsync, that enables you to get the timestamp of the last successful First Sync of the Day synchronization performed on the device. The timestamp is in the ANSI format (YYYY-MM-DD hh:mm:ss).
- **[Facade.launchAgentForce()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_launchagentforce.htm&release=264.0.0&type=5)**  
    Sends specific context details to the agent dynamically during the Agentforce conversation in the Consumer Goods Cloud mobile app.
- **[Facade.putTrackedObjectInTransaction(object description)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_puttqobjectintransaction.htm&release=264.0.0&type=5)**  
    This asynchronous method stores an object change related information in a queue and commits it as part of the next save action triggered by an Consumer Good (CG) Cloud offline mobile app user.
- **[Facade.requestBatchNftDataAndWait()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_facaderequestbatchnftdatawait.htm&release=264.0.0&type=5)**  
    Performs a bulk named fetch trees (NFTs) request. This method completes after all the requested NFTs are processed.
- **[Facade.requestSfDataOnDemandAsync(<nft name>, <array of nft ids>)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_facaderequestsfdata.htm&release=264.0.0&type=5)**  
    When Consumer Goods offline mobile app is launched, the devices are synced and Consumer Goods Cloud Mobile App Framework automatically checks for and downloads new or modified tracked objects. A BoSfReplicationCallback.requestOnDemandDataAsync method is called to trigger the named fetch tree (NFT) sync. This method retrieves the IDs of all the mandatory NFTs and calls the Facade.requestSfDataOnDemandAsync method to request for NFT synchronization.
- **[Facade.requestBatchNftDataAndContinue()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_facaderequestbatch.htm&release=264.0.0&type=5)**  
    Performs a bulk Named Fetch Trees request. This method completes immediately and the NFT requests are handled in the backend.
- **[Facade.saveTrackedObject(object description)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_savetqobject.htm&release=264.0.0&type=5)**  
    This asynchronous method immediately commits the changes to an object when a save action is triggered in the Consumer Goods Cloud (CG Cloud) offline mobile app.
- **[Facade.selectBatchSQLAsync()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_facadeselectbatch.htm&release=264.0.0&type=5)**  
    Performs a bulk SQL select request.
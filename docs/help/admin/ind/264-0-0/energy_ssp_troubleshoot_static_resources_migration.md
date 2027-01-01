---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63877a9bb4ab8f2ea7273f7d6c8d6a4ef258b369d99d4cf343bf606cde18ef06
title: Troubleshoot Static Resources Migration for Utilities Self Service Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_ssp_troubleshoot_static_resources_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_ssp_troubleshoot_static_resources_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f85d7e161babdd32f97e0b2c477313b3838db19fc1e9d2efb7e45501ff9d3880
description: Troubleshoot issues that can occur when you deploy Utilities Self Serve Portal datapacks to your org.
products:
  - Energy and Utilities
release: "264"
---
# Troubleshoot Static Resources Migration for Utilities Self Service Portal

Troubleshoot issues that can occur when you deploy Utilities Self Serve Portal datapacks to your org.

## Error deploying decisionMatrixDefinition and expressionSetDefinition metadata

Visual Studio Code displays an error that reads:

```
salesforce_sfdx/main/default/decisionMatrixDefinition/Utilities_Application_Approval_DM.decisionMatrixDefinition-meta.xml  Matrix cannot be updated/deleted when the associated decision matrix version is enabled.              
salesforce_sfdx/main/default/expressionSetDefinition/Utilities_Application_Approval_Rule.expressionSetDefinition-meta.xml  This Expression Set Version already exists in Active state, Please create a new version and try again.
```

The error may be caused if the decisionMatrixDefinition (Utilities\_Application\_Approval\_DM) and expressionSetDefinition(Utilities\_Application\_Approval\_Rule) metadata present in zip are already available in the org.

To solve this problem, ignore decisionMatrixDefinition and expressionSetDefinition components in the list, then select the rest of the components and deploy them.

![Deploy all components except the expression set and decision matrix components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/static_resources/ssp_troubleshoot1.png)

## Error deploying EUC\_SSP\_OSRT\_Sfdx\_Datapacks metadata

The static resource permission set fails while deploying with an error -

`The permission set license doesn't allow Apex Class Access`

To solve this issue, perform the following:

1. Download and unzip **EUC\_SSP\_OSRT\_Sfdx\_Datapacks**.
    
    For instructions, see [Download Datapacks for Utility Self Serve Portal](https://help.salesforce.com/s/articleView?id=ind.energy_ssp_download_static_resources_datapacks.htm&language=en_US).
2. Go to salesforce\_sfdx/main/default/permissionsets/
    1. Open the OmniStudio\_User\_Read.permissionset-meta.xml file and remove the following code.
        
        ```
        <classAccesses>
            <apexClass>vlocity_cmt__DefaultOmniScriptEditBlock</apexClass>
            <enabled>true</enabled>
          </classAccesses>
          <classAccesses>
            <apexClass>vlocity_cmt__DefaultUserCustomLabelsImplementation</apexClass>
            <enabled>true</enabled>
          </classAccesses>
        ```
    2. Save your changes.
    3. Open the EnergySelfServiceCCUser.permissionset-meta.xml file and add the following code.
        
        ```
        <classAccesses>
               <apexClass>vlocity_cmt__DefaultOmniScriptEditBlock</apexClass>
               <enabled>true</enabled>
               </classAccesses>
               <classAccesses>
               <apexClass>vlocity_cmt__DefaultUserCustomLabelsImplementation</apexClass>
               <enabled>true</enabled>
               </classAccesses>
        ```
    4. Save your changes.
    5. Open the EnergySelfServiceGuestUser.permissionset-meta.xml file and add the following code.
        
        ```
        <classAccesses>
        
            <apexClass>vlocity_cmt__DefaultOmniScriptEditBlock</apexClass>
        
            <enabled>true</enabled>
        
          </classAccesses>
        ```
    6. Save your changes.
3. Zip the parent folder and deploy.
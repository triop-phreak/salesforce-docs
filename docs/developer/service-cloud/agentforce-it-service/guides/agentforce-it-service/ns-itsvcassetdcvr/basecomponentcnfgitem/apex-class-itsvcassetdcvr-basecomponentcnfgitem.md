---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0ad36b543c95ac1ec2c56e20e4a19de857b154e6de07d442610ec66581612b7
title: BaseComponentCnfgItem Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/ns-itsvcassetdcvr/basecomponentcnfgitem/apex-class-itsvcassetdcvr-basecomponentcnfgitem.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/apex-class-itsvcassetdcvr-basecomponentcnfgitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f9a54f9cacf5e586da1368084b3bed04a585a53d44ba1b5eb4f91a537fcf2b4
products:
  - Agentforce IT Service
---

# BaseComponentCnfgItem Class

Abstract class that represents a base component configuration item in IT Service Asset Discovery. Stores the field labels for the component configuration item.

## Namespace

[`ItSvcAssetDcvr`](https://developer.salesforce.com/docs/service/agentforce-it-service/apex-namespace-itsvcassetdcvr.md)

## Example

This is an example implementation of the `ItSvcAssetDcvr.BaseComponentCnfgItem` abstract class.


```class

// Represents a CrowdStrike application (software) configuration item discovered on an asset.
// Extends the base component config item from the IT Service Asset Discovery framework.
global class CrowdstrikeApplnCnfgItem extends ItSvcAssetDcvr.BaseComponentCnfgItem {

    // Maps each field's API name to a human-readable display label used by the UI.
    private static final Map<String, String> CS_APP_LABELS = new Map<String, String>{
        'softwareName' => 'Software Name',              // Name of the discovered software
        'softwareVersion' => 'Software Version',         // Installed version of the software
        'softwareInstallDate' => 'Software Install Date',// Date the software was installed
        'softwarePublisher' => 'Software Publisher',     // Vendor/publisher of the software
        'softwareType' => 'Software Type',               // Category/type of the software
        'assetName' => 'Asset Name'                      // Name of the asset the software runs on
    };

    // No-arg constructor: passes the field label map to the base class so it knows how to display each field.
    global CrowdstrikeApplnCnfgItem() {
        super(CS_APP_LABELS);
    }

    // Fields exposed to Lightning/Aura components; each holds a discovered software attribute value.
    @AuraEnabled global String softwareName;         // Name of the discovered software
    @AuraEnabled global String softwareVersion;      // Installed version of the software
    @AuraEnabled global String softwareInstallDate;  // Date the software was installed
    @AuraEnabled global String softwarePublisher;    // Vendor/publisher of the software
    @AuraEnabled global String softwareType;         // Category/type of the software
    @AuraEnabled global String assetName;            // Name of the asset the software runs on
    @AuraEnabled global String cnfgItemTypeName;     // Name of this configuration item type
}
```

-   **[BaseComponentCnfgItem Constructors](#basecomponentcnfgitem-constructors)**  

-   **[BaseComponentCnfgItem Properties](#basecomponentcnfgitem-properties)**  


## BaseComponentCnfgItem Constructors

The following are constructors for `BaseComponentCnfgItem`.

-   **[BaseComponentCnfgItem(fieldLabels)](#basecomponentcnfgitemfieldlabels)**  


    Creates a new instance of the `ItSvcAssetDcvr.BaseComponentCnfgItem` class using the specified `fieldLabels` payload parameter.


### `BaseComponentCnfgItem(fieldLabels)`

Creates a new instance of the `ItSvcAssetDcvr.BaseComponentCnfgItem` class using the specified `fieldLabels` payload parameter.

#### Signature

`public BaseComponentCnfgItem(Map<String,String> fieldLabels)`



#### Parameters

**fieldLabels:** Type: Map\<String,String>. Required. Specifies the field labels that map Apex fields in the class to the corresponding configuration item display names used by Content Management Database (CMDB).

## BaseComponentCnfgItem Properties

The following are properties for `BaseComponentCnfgItem`.

-   **[fieldLabels](#fieldlabels)**  


    A map of field API names to their display labels for the component configuration item.


### `fieldLabels`

A map of field API names to their display labels for the component configuration item.

#### Signature

`public Map<String,String> fieldLabels {get; set;}`



#### Property Value

Type: Map\<String,String>


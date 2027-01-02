---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99d193fca1b427849f3198a8ae9ed7a7bbc6aa5e2b77bd181f8fa3037bccc07f
title: BaseParentCnfgItem Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/ns-itsvcassetdcvr/baseparentcnfgitem/apex-class-itsvcassetdcvr-baseparentcnfgitem.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/apex-class-itsvcassetdcvr-baseparentcnfgitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f74fb9b2ea601079650b36a948d9e23a341cc2f16ac4ed550eeee422d0c344d3
products:
  - Agentforce IT Service
---

# BaseParentCnfgItem Class

Abstract class that represents a base parent configuration item in IT Service Asset Discovery. Stores the field labels for the parent configuration item.

## Namespace

[`ItSvcAssetDcvr`](https://developer.salesforce.com/docs/service/agentforce-it-service/apex-namespace-itsvcassetdcvr.md)

## Example

This is an example implementation of the `ItSvcAssetDcvr.BaseParentCnfgItem` abstract class.


```class

// Represents a CrowdStrike compute (device/machine) configuration item discovered on an asset.
// Extends the base PARENT config item from the IT Service Asset Discovery framework, so it can
// hold child config items (installed software, vulnerabilities, login and network history).
global class CrowdstrikeComputeCnfgItem extends ItSvcAssetDcvr.BaseParentCnfgItem {

    // Maps each field's API name to a human-readable display label used by the UI.
    private static final Map<String, String> CS_COMPUTE_LABELS = new Map<String, String>{
        'assetName' => 'Asset Name',
        'serialNumber' => 'Serial Number',
        'lastDiscoveredOn' => 'Last Discovered On',
        'manufacturer' => 'Manufacturer',
        'osMajorVersion' => 'OS Major Version',
        'osMinorVersion' => 'OS Minor Version',
        'operatingSystem' => 'Operating System',
        'buildVersion' => 'Build Version',
        'osBuildNumber' => 'OS Build Number',
        'deviceModelName' => 'Device Model Name',
        'modelNumber' => 'Model Number',
        'hardwareModel' => 'Hardware Model',
        'macAddress' => 'MAC Address',
        'hostName' => 'Host Name',
        'deviceName' => 'Device Name',
        'loggedInAt' => 'Logged In At',
        'loggedInBy' => 'Logged In By',
        'ipAddress' => 'IP Address',
        'biosBuildNumber' => 'BIOS Build Number',
        'deviceSerialNumber' => 'Device Serial Number',
        'lastDiscoveredBy' => 'Last Discovered By',
        'ciLocation' => 'CI Location',
        'defaultGateway' => 'Default Gateway',
        'hardwareType' => 'Hardware Type',
        'localFqdn' => 'Local FQDN',
        'deviceManufacturerName' => 'Device Manufacturer Name',
        'FirstDiscoveredOn' => 'First Discovered On',
        'FirstDiscoveredBy' => 'First Discovered By',
        'CreatedOn' => 'Created On',
        'CreatedBy' => 'Created By',
        'sources' => 'Sources',
        'biosManufacturer' => 'BIOS Manufacturer',
        'osCaption' => 'OS Caption',
        'osDescription' => 'OS Description',
        'osType' => 'OS Type'    };

    // No-arg constructor: passes the field label map to the base class so it knows how to display each field.
    global CrowdstrikeComputeCnfgItem() {
        super(CS_COMPUTE_LABELS);
    }

    // Child config-item collections related to this compute device (exposed to Lightning/Aura).
    @AuraEnabled global List<CrowdstrikeApplnCnfgItem> installedSoftware;        // Software applications installed on the device
    @AuraEnabled global List<CrowdstrikeVulnerabilityCnfgItem> vulnerabilities;  // Security vulnerabilities detected on the device
    @AuraEnabled global List<CrowdstrikeLoginHistCnfgItem> loginHistory;         // History of logins to the device
    @AuraEnabled global List<CrowdstrikeNtwkAddrHistCnfgItem> networkHistory;    // History of network addresses used by the device

    // Scalar attributes of the discovered compute device (exposed to Lightning/Aura).
    @AuraEnabled global String assetName;                // Name of the asset/device
    @AuraEnabled global String serialNumber;             // Serial number of the device
    @AuraEnabled global DateTime lastDiscoveredOn;       // Timestamp the device was last discovered
    @AuraEnabled global String manufacturer;             // Manufacturer of the device
    @AuraEnabled global String osMajorVersion;           // Major version of the operating system
    @AuraEnabled global String osMinorVersion;           // Minor version of the operating system
    @AuraEnabled global String operatingSystem;          // Operating system name
    @AuraEnabled global String buildVersion;             // OS/software build version
    @AuraEnabled global String osBuildNumber;            // Operating system build number
    @AuraEnabled global String deviceModelName;          // Model name of the device
    @AuraEnabled global String modelNumber;              // Model number of the device
    @AuraEnabled global String hardwareModel;            // Hardware model identifier
    @AuraEnabled global String macAddress;               // MAC (hardware network) address
    @AuraEnabled global String hostName;                 // Network host name of the device
    @AuraEnabled global String deviceName;               // Device name
    @AuraEnabled global DateTime loggedInAt;             // Timestamp of the most recent login
    @AuraEnabled global String loggedInBy;               // User who most recently logged in
    @AuraEnabled global String ipAddress;                // IP address of the device
    @AuraEnabled global String biosBuildNumber;          // BIOS build number
    @AuraEnabled global String deviceSerialNumber;       // Device-level serial number
    @AuraEnabled global String lastDiscoveredBy;         // Source/user that last discovered the device
    @AuraEnabled global String ciLocation;               // Physical/logical location of the config item
    @AuraEnabled global String defaultGateway;           // Default network gateway
    @AuraEnabled global String hardwareType;             // Type/category of hardware
    @AuraEnabled global String localFqdn;                // Local fully qualified domain name
    @AuraEnabled global String deviceManufacturerName;   // Device manufacturer name
    @AuraEnabled global String sources;                  // Data source(s) the info was discovered from
    @AuraEnabled global String biosManufacturer;         // Manufacturer of the BIOS
    @AuraEnabled global String osCaption;                // OS caption/friendly label
    @AuraEnabled global String osDescription;            // Description of the operating system
    @AuraEnabled global String osType;                   // Type/family of the operating system
    @AuraEnabled global List<ItSvcAssetDcvr.CnfgItemTag> tags;    // Tags associated with this config item
    @AuraEnabled global String cnfgItemTypeName;         // Name of this configuration item type
}
```

-   **[BaseParentCnfgItem Constructors](#baseparentcnfgitem-constructors)**  

-   **[BaseParentCnfgItem Properties](#baseparentcnfgitem-properties)**  


## BaseParentCnfgItem Constructors

The following are constructors for `BaseParentCnfgItem`.

-   **[BaseParentCnfgItem(fieldLabels)](#baseparentcnfgitemfieldlabels)**  


    Creates a new instance of the `ItSvcAssetDcvr.BaseParentCnfgItem` class using the specified `fieldLabels` payload parameter.


### `BaseParentCnfgItem(fieldLabels)`

Creates a new instance of the `ItSvcAssetDcvr.BaseParentCnfgItem` class using the specified `fieldLabels` payload parameter.

#### Signature

`public BaseParentCnfgItem(Map<String,String> fieldLabels)`



#### Parameters

**fieldLabels:** Type: Map\<String,String>. Required. Specifies the field labels that map Apex fields in the class to the corresponding configuration item display names used by Content Management Database (CMDB).

## BaseParentCnfgItem Properties

The following are properties for `BaseParentCnfgItem`.

-   **[fieldLabels](#fieldlabels)**  


    A map of field API names to their display labels for the parent configuration item.


### `fieldLabels`

A map of field API names to their display labels for the parent configuration item.

#### Signature

`public Map<String,String> fieldLabels {get; set;}`



#### Property Value

Type: Map\<String,String>


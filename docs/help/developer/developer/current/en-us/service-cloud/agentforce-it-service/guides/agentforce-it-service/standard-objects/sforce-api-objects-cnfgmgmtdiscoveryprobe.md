---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9e93a977e0ee359c5ae2248fd40f2ec0090e9c86d662283c3c94b8f565f49a3
title: CnfgMgmtDiscoveryProbe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-cnfgmgmtdiscoveryprobe.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoveryprobe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cbd6f1bb1c1a7e98487d8897ff0282e0c23cebc8f5f9b68b596ceda54c1c384
products:
  - Agentforce IT Service
---

# CnfgMgmtDiscoveryProbe

Represents the definition of probe types that determine which commands or scripts are executed during a discovery scan. For example, deep host scan, basic host scan, or vcenter scan. This object is available in API version 65.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### Category

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Category to which this group probe belongs. For example, network scans or cloud scans.
-   **Possible values**:

    -   `CLOUD_VIRTUALISATION_AND_INFRA`—Cloud virtualisation and infra
    -   `NETWORK_SCAN`—Network scan
    -   `PRESCAN_AND_UTILITIES`—Prescan and utilities

### Description

-   **Type**: textarea
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Description of the group probe.

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Nillable, Sort
-   **Description**: Name of the group probe.

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Refers to a unique identifier that designates the user. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ProbeType

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Stores the type of the group probe.
-   **Possible values**:

    -   `awsCloudDiscovery`—Aws Cloud Discovery
    -   `azureCloudDiscovery`—Azure Cloud Discovery
    -   `basicDataScanWithCredential`—Basic Data Scan With Credential
    -   `basicHostScan`—Basic Host Scan
    -   `basicScan`—Basic Scan
    -   `deepHostScanSshSnmpWindowsPowershell`—Deep Host Scan (SSH, SNMP, PowerShell)
    -   `deepHostScanWmicSshSnmp`—Deep Host Scan (WMIC, SSH, SNMP)
    -   `hostPingScan`—Host Ping Scan
    -   `hostTypeScan`—Host Type Scan
    -   `internalDebugWorkflow`—Internal Debug Workflow
    -   `paexecCleanup`—Paexec Cleanup
    -   `portScan`—Port Scan
    -   `vcenterScan`—Vcenter Scan


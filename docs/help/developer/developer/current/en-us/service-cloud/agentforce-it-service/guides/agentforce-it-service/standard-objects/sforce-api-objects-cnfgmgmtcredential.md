---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63cf6cdf9f2a769addba258a2671c15927afd38f4e457a9dc347b3aa0533dee8
title: CnfgMgmtCredential
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-cnfgmgmtcredential.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtcredential.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1430984fc65535dec2dae29f98e249f72fc7fc9b52b21c495ef27da045da9549
products:
  - Agentforce IT Service
---

# CnfgMgmtCredential

Represents authentication information needed to access and interact with various IT devices and systems during the discovery processes. For example, SSH key. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CredentialType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of credentials that are used to connect to the configuration management database.
-   **Default value**: `SSH`
-   **Possible values**:

    -   `AWS_ACCOUNT`—AWS Account
    -   `AZURE_ACCOUNT`—Azure Account
    -   `EMC_VNX`—EMC VNX
    -   `KUBERNETES`—Kubernetes
    -   `MERAKI`—Meraki
    -   `MICROSOFT_INTUNE`—Microsoft Intune
    -   `SCCM_HOST`—SCCM Host
    -   `SNMP`
    -   `SNMP_V3`—SNMP V3
    -   `SQL_SERVER`—SQL Server
    -   `SSH`
    -   `SSH_PRIVATE_KEY`—SSH Private Key
    -   `VMWARE`—VMware
    -   `V_CENTER`—V Center
    -   `WINDOWS`—Windows
    -   `WINDOWS_AD_DOMAIN_CONTROLLER`—Windows AD Domain Controller
    -   `XTREM_IO`—Xtrem IO

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of credentials that are used to connect to the configuration management database.

### NamedCredentialId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The named credential mapped to the credentials used to connect with a configuration management database. This field is a relationship field.
-   **Relationship Name**: NamedCredential
-   **Refers To**: NamedCredential

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the user who owns the record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the credential that determines whether the credentials are used during asset discovery scans or not.
-   **Default value**: `ACTIVE`
-   **Possible values**:

    -   `ACTIVE`—Active
    -   `EXPIRED`—Expired
    -   `INACTIVE`—Inactive


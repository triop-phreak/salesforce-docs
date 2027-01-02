---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c5773d91c9c581cf488136787f5f7bdab018aea9aa13007abf369b7d8e83fc0
title: CnfgMgmtDiscoveryTgtParm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/standard-objects/sforce-api-objects-cnfgmgmtdiscoverytgtparm.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/sforce-api-objects-cnfgmgmtdiscoverytgtparm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15494d62dc3bb5b29108469452b68f46bfaf3ba899101264e293e2eef9332673
products:
  - Agentforce IT Service
---

# CnfgMgmtDiscoveryTgtParm

Represents the definition of parameters used to control or refine cloud infrastructure scans. For example, imported items such as virtual machines, ports, or host names. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CnfgMgmtDiscoveryProbe

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Name of the probe type linked to this import setting.

### CnfgMgmtDiscoveryTargetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Reference to the discovery target associated with this credential. This field is a relationship field.
-   **Relationship Name**: CnfgMgmtDiscoveryTarget
-   **Relationship Type**: Master-detail
-   **Refers To**: CnfgMgmtDiscoveryTarget (the master object)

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
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The name of the record.

### ParameterName

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Type of item to import during a scan.
-   **Possible values**:

    -   `AWS_AMI`—AWS AMI
    -   `AWS_AUTO_SCALING`—AWS Auto Scaling
    -   `AWS_DATABASES_AND_CLUSTERS`—AWS Databases and Clusters
    -   `AWS_DYNAMODB`—AWS DynamoDB
    -   `AWS_EBS`—AWS EBS
    -   `AWS_EC2_INSTANCE`—AWS EC2 Instance
    -   `AWS_ECR`—AWS ECR
    -   `AWS_LOAD_BALANCER`—AWS Load Balancer
    -   `AWS_NAT_GATEWAYS`—AWS Nat Gateways
    -   `AWS_NETWORK_ACLS`—AWS Network ACLs
    -   `AWS_S3`—AWS S3
    -   `AWS_SECURITY_GROUP`—AWS Security Group
    -   `AWS_SNAPSHOT`—AWS Snapshot
    -   `AWS_VPC`—AWS VPC
    -   `AZURE_APPLICATION_GATEWAY`—Application Gateway
    -   `AZURE_APP_SERVICES`—App Services
    -   `AZURE_NETWORK_SECURITY_GROUP`—Network Security Group
    -   `AZURE_SQL_MANAGED_INSTANCE`—SQL Managed Instance
    -   `AZURE_SQL_SERVERS`—SQL Servers
    -   `AZURE_VIRTUAL_MACHINE`—Virtual Machine
    -   `AZURE_VIRTUAL_MACHINE_SCALESETS`—Virtual Machine ScaleSets
    -   `AZURE_VIRTUAL_NETWORK`—Virtual Network
    -   `EXCLUDED_IP_RANGES`—Excluded IP Ranges
    -   `HOSTS`—Hosts
    -   `IP_RANGES`—IP Ranges
    -   `PORT`—Por

### ParameterValue

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: List of values for the selected parameter. For example, 192.168.0.0/24.


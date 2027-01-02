---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 444ebb4fd2a73f1ff12941487acbaaf4f62a7c731ca600bed13c832aed1b3656
title: Windows Host
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/guides/agentforce-it-service/cmdb-ci-types/cmdb-ci-windows-host.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-windows-host.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b38f13c6926b8da2cb9bb489f0c22dd8dd74de9dd2e2b183dc49ec67b895ce03
products:
  - Agentforce IT Service
---

# Windows Host

Represents a Windows Host configuration item in the Configuration Management Database (CMDB). This CI type is a subclass of Compute.

## Configuration Item Type Definition

|||
|-|-|
|Name|Windows Host|
|Developer Name|`SD_WiHo`|
|Component|No|
|End User Compute/Unmetered|Yes|
|Parent|[Compute](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-ci-compute.md)|
|Rule Name|Default rule for all Cisco UCS|
|Identifier(s)|MAC address Hostname|

## Attributes

### OS Major Version

-   **Type**: text
-   **Developer Name**: `SD_OsMaVe`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os major version of the Windows Host.
-   **Required**: Optional

### OS Minor Version

-   **Type**: text
-   **Developer Name**: `SD_OsMiVe`
-   **Attribute Set**: [Operating System Details](https://developer.salesforce.com/docs/service/agentforce-it-service/guide/cmdb-attributes-set/cmdb-attribute-set-operating-system-details.md)
-   **Description**: The os minor version of the Windows Host.
-   **Required**: Optional


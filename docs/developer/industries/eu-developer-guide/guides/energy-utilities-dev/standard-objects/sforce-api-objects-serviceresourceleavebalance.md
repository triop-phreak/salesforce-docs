---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8df460fe4e14d400ecaa2e3a09c72855fa3797dbca2b4c759bb85affcf9d998
title: ServiceResourceLeaveBalance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-serviceresourceleavebalance.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-serviceresourceleavebalance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad799a1a14eac120dedbade6025785fbfa6d4b16a26f69d205ac03c4d7110184
products:
  - Energy and Utilities
---

# ServiceResourceLeaveBalance

Stores the leave balances for service resources. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the service resource leave balance.

### Service Resource

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The service resource associated with the leave balance.

### LeaveType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of the leave.
-   **Possible values**:

    -   `Vacation`
    -   `Sick`
    -   `Parental`
    -   `Bereavement`
    -   `Others`

### TotalLeaveCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The total number of leave days allotted to the service resource.

### AvailableLeaveCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The remaining number of leave days available to the service resource.


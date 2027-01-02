---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d09032d4ebe0bf790794cfb4d255508fed17e3c1378dd153512cb896f1b6ee4a
title: AppointmentAssignmentPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-appointmentassignmentpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-appointmentassignmentpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f89bbda5af63eda6befcd99c2044d6d2e6362aecea997e3940fb30cf6ed9eb1
products:
  - Salesforce Platform
---

# AppointmentAssignmentPolicy

Stores information about resource assignment rules.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. The name:
- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can't end with an underscore
- can't contain 2 consecutive underscores
In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the appointment assignment policy.
- **Possible values:**
  - **Possible** — Possible
  - **da** — da
  - **de** — de
  - **en_US** — en_US
  - **es** — es
  - **es_MX** — es_MX — Mexican)
  - **fi** — fi
  - **fr** — fr
  - **it** — it
  - **ja** — ja
  - **ko** — ko
  - **nl_NL** — nl_NL
  - **no** — no
  - **pt_BR** — pt_BR — Brazilian)
  - **ru** — ru
  - **sv** — sv
  - **th** — th
  - **zh_CN** — zh_CN — Simplified)
  - **zh_TW** — zh_TW — Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label for the appointment assignment policy.

### PolicyApplicableDuration

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 53.0
- **Description:** The frequency at which the utilization of service resources is calculated.

The default value is Parameter-Based.
- **Possible values:**
  - **Parameter-Based** — Parameter-Based
  - **Monthly** — Monthly
  - **Weekly** — Weekly

### PolicyType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of appointment assignment policy.
- **Possible values:**
  - **loadBalancing** — loadBalancing

### UtilizationFactor

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Specifies the count type for the resource utilization.

The default value is TotalAppointmentDuration.
- **Possible values:**
  - **NumberOfAppointments** — NumberOfAppointments
  - **TotalAppointmentDuration** — TotalAppointmentDuration


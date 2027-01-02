---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dce576c38b536ddde668267e29ace9a2d2d362825555e279334a72369f1150c
title: HcServiceOrchestrationSetting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-mdt-service-orchestration-setting.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-mdt-service-orchestration-setting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb14d996314a220c6ddf925fbbcb7002f38904065e77a8ea60c31789ec22296a
products:
  - Health
---

# HcServiceOrchestrationSetting

Determines order of execution of parser operations.

**note:** New custom fields can’t be added to managed custom metadata types.

## Supported Calls

`describeLayout()`, `query()`, `retrieve()`

## Fields

### Active\_\_c

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the record is active.

### ProcessId\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Limit 255 characters.

### Required\_\_c

- **Type**: boolean
- **Properties**: Filter, Group, Sort
- **Description**: Configuration value for a particular setting.

### Step\_\_c

- **Type**: int
- **Properties**: Filter, Group, Sort
- **Description**: Position of this operation in the sequence of operations.

### StepClass\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Limit 255 characters.

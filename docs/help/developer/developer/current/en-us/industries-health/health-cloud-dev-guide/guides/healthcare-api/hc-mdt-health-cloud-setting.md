---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 717126db41377afbb3e87306889ae990c7ebe307773ba2e59efa44878c119bc1
title: HealthCloudSetting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-mdt-health-cloud-setting.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-mdt-health-cloud-setting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53d48563568238725a752e3f30e3f64a0806d8ccba4eafa06b330ecd61094592
products:
  - Health
---

# HealthCloudSetting

Holds mappings for field sets and other customizable elements in Health Cloud. To change a delivered setting, deactivate the setting, clone it, and make the new setting active.

**note:** New custom fields can’t be added to managed custom metadata types.

## Supported Calls

`describeLayout()`, `query()`, `retrieve()`

## Fields

### Active\_\_c

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the record is active.

### SettingName\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Name of the configuration setting or value that is mapped.

### SettingValue\_\_c

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Configuration value for a particular setting.

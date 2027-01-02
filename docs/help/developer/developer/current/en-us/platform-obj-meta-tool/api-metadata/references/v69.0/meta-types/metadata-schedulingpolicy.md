---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b53c8c538411cb982b7cfb352c19b71983829f8a67acb4702aff997a54387aa
title: SchedulingPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-schedulingpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-schedulingpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f04d1527095827e78c78ed5c4039f1d18f526e4cf2bef3adea1e270d7ba4acf9
products:
  - Salesforce Platform
---
# SchedulingPolicy

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### dailyOptimization

- **Type:** boolean
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is protected (true) or unprotected (false). Protected components in a managed package can't be referenced by subscriber org customizations.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### schedulingCategory

- **Type:** [SchedulingCategory (enumeration of type string)](#schedulingcategory-type)
- **Required:** Yes

### schedulingPolicyObjectives

- **Type:** [SchedulingPolicyObjective[]](#schedulingpolicyobjective-type)
- **Required:** No

### schedulingPolicyRules

- **Type:** [SchedulingPolicyRule[]](#schedulingpolicyrule-type)
- **Required:** No

## SchedulingCategory Type

Represents a category used to classify or group scheduling-related records for organizational and assignment purposes.

## SchedulingPolicyObjective Type

### Fields

#### schedulingObjective

- **Type:** string
- **Required:** Yes

#### schedulingScope

- **Type:** SchedulingScope (enumeration of type string)
- **Required:** No

#### weight

- **Type:** int
- **Required:** Yes

## SchedulingPolicyRule Type

### Fields

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

#### schedulingRule

- **Type:** string
- **Required:** Yes

#### schedulingScope

- **Type:** SchedulingScope (enumeration of type string)
- **Required:** No


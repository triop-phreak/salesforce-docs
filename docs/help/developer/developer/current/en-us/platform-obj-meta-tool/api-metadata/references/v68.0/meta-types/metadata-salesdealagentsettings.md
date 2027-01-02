---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d7063006034d93a170830c3aa985997a9498565a46aeec990593111dc331780
title: SalesDealAgentSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-salesdealagentsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-salesdealagentsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 151a03430de8444b4dfa641a44a3d867de508283418ca066cb9848cf0c9e80b3
products:
  - Salesforce Platform
---
# SalesDealAgentSettings

Represents the org-level settings that modify the Pipeline Management feature in Agentforce Sales.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

SalesDealAgentSettings components are stored in the **settings** directory. Files use the **.settings** file extension.

## Fields

### enableAiGenActionItemRoleHierarchy

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Autopilot action items respect the role hierarchy when determining visibility. The default value is `false`.

### enableAiGenFieldUpdateUseOwnerLocale

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Autopilot uses the record owner's locale. The default value is `false`.

### enableDealAgent

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Agentforce Pipeline Management is enabled (`true`) or not (`false`). The default value is `false`.

### enableDealAgentAutoApproveAllTasks

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Autopilot suggestions are automatically approved, without requiring manual review. The default value is `false`. Only affects Autopilot suggestions when `enablePipelineManagementWizardEligible` is `false`.

### enablePipelineManagementWizardEligible

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether access to the Pipeline Management setup wizard is enabled. The default value is `false`. Admins turn on Autopilot with the Pipeline Management setup wizard.


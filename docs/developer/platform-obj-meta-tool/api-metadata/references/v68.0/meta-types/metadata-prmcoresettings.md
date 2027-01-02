---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70e5864747566676ab34d3fb6149247686a23e324abec206192430e67a16d499
title: PrmCoreSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-prmcoresettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-prmcoresettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6f949f6983575fa0b40525093975b309aa191b6ba6ecbb348de45d59d6cd2fd
products:
  - Salesforce Platform
---
# PrmCoreSettings

Represents a configuration record for Partner Relationship Management (PRM) core settings, storing enabled or disabled states for PRM features such as channel management, deal registration, joint business plans, partner connect options, and AI-assisted partner capabilities.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PrmCoreSettings components are stored in the **settings** directory. Files use the **.settings** file extension.

## Version

Introduced in API version 65.0.

## Fields

### enableAgentforceForPartners

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Agentforce functionality is enabled for partner users in this component's configuration. The default value is `false`.

### enableChannelManagement

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether channel management features are enabled, allowing the organization to manage partner channel relationships and hierarchies. The default value is `false`.

### enableChannelMarketingEligibility

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether channel marketing eligibility features are enabled, controlling whether partners can be evaluated for marketing program participation. The default value is `false`.

### enableDealRegistration

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether deal registration is enabled, allowing partners to submit and track deal registrations within the configured environment. The default value is `false`.

### enableEnablementPRMPages

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether enablement-specific PRM pages are enabled, making those pages available within the partner relationship management configuration. The default value is `false`.

### enableJointBusinessPlans

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether joint business plans are enabled, allowing the organization and its partners to collaboratively create and manage shared business planning records. The default value is `false`.

### enablePartnerConnectEnhanced

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the enhanced Partner Connect experience is enabled, activating expanded partner connectivity and collaboration features. The default value is `false`.

### enablePartnerConnectForPartners

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Partner Connect is enabled for partner users, controlling partner-side access to Partner Connect functionality. The default value is `false`.

### enablePartnerEAC

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Partner Einstein Activity Capture (EAC) feature is enabled for partner users in this configuration. The default value is `false`.

### enablePartnerWhatsappAgent

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the WhatsApp agent feature is enabled for partner users, allowing partners to interact through WhatsApp-based agent functionality. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of a PrmCoreSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<PrmCoreSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableAgentforceForPartners>false</enableAgentforceForPartners>
    <enableChannelManagement>false</enableChannelManagement>
</PrmCoreSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>PrmCore</members>
        <name>Settings</name>
    </types>
    <version>65.0</version>
</Package>
```


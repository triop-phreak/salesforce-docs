---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21191363bbc187c7d13904e8df83fe88ab4f161271573adb20e06f7f0a233faf
title: lightningCommunity__Page Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/targets/targets-lightning-community-page.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-community-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7343cbce81e909683cce6fbf9b7c349ea109a0b19d86913dd04900ba65e7b86f
products:
  - Salesforce Platform
---
# `lightningCommunity__Page` Target

Enables a component to be used on a page in Experience Builder. Components appear in the Components panel.

## Syntax

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>58.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightningCommunity__Page</target>
        <target>lightningCommunity__Default</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightningCommunity__Default">
            <property name="buttonLabel" type="String" default="Submit" label="Button label" description="Enter a label for your button"></property>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>
```

## Usage

To expose editable properties, use this target with [`lightningCommunity__Default`](https://developer.salesforce.com/docs/platform/lwc/guide/targets-lightning-community-default.md).
`lightningCommunity__Page` doesn't support component properties.

**See Also**

- [Configure a Component for Experience Builder Sites](https://developer.salesforce.com/docs/platform/use/use-config-for-community-builder.md)
- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference-configuration-tags.md)

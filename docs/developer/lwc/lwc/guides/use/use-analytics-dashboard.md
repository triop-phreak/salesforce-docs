---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94bad71434e7224f890c10b6895435d9b46b5767f923ab7ec2a73c1ec157b1c6
title: Configure a Component for CRM Analytics Dashboards
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-analytics-dashboard.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-analytics-dashboard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82baad37c1947a1594ca261b23186c2c72f2d69c63ae444b085b0f88c6efcae8
products:
  - Salesforce Platform
---
# Configure a Component for CRM Analytics Dashboards

Implement custom functionality using Lightning web components and then use them interactively with CRM Analytics dashboard widgets and steps.

## 1. Add the CRM Analytics Target in the Configuration File

The [`componentName.js-meta.xml` file](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md) defines the metadata values for the component, including the setting to allow usage in a CRM Analytics dashboard. Add the `analytics__Dashboard` target to the component’s configuration file. Ensure that the `isExposed` attribute is set to `true` so the component is visible to the CRM Analytics designer UI.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <isExposed>true</isExposed>
    <targets>
        <target>analytics__Dashboard</target>
    </targets>
</LightningComponentBundle>
```

## 2. Set Component Configuration Options

In the [`componentName.js-meta.xml` file](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md), add a `targetConfig` for the `analytics__Dashboard` target. Set the `hasStep` tag to `true` if the component is designed to use CRM Analytics query data from a dashboard step. For each component attribute that is designed to be used by a CRM Analytics dashboard, add `property` tag.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <targetConfig targets="analytics__Dashboard">
        <hasStep>true</hasStep>
        <property name="title" type="String" label="Title" description="Component Title" required="true" />
    </targetConfig>
</LightningComponentBundle>
```

In addition to the common data types, the `analytics__Dashboard` target also supports `Measure` and `Dimension` data types for components with `<hasStep>true</hasStep>`. The dashboard editor is able to choose a column of the given data type from the results of the attached step.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <targetConfig targets="analytics__Dashboard">
        <hasStep>true</hasStep>
        <property name="labelColumn" type="Dimension" label="Label Column" description="Segment Label" required="true" />
    </targetConfig>
</LightningComponentBundle>
```

After completing these steps, add your Lightning web component as a component widget in the CRM Analytics Studio dashboard editor. For more information, see the [Lightning Web Components in CRM Analytics Dashboards](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_lwc_in_db.meta/bi_dev_guide_lwc_in_db/bi_lwc_in_db_overview.htm) developer guide.

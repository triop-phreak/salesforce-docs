---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7618f031590c49d69a176a6e0d091b07d666ef1031d23f9b682428c250d486a3
title: Configure a Component for the Email Builder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-config-for-email-builder-component-steps.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-email-builder-component-steps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c8141ad0eba412165b6c42583252ab72f90523d52323fabcf634344e554f8a1
products:
  - Salesforce Platform
---
# Configure a Component for the Email Builder

Make a custom Lightning Web Component available in the Pardot Email Content Builder, where users can add it to their email content.

In the component’s configuration file, add the `lightningStatic__Email` target for the Email Content Builder. Set `<isExposed>` to `true`.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>53.0</apiVersion>
  <isExposed>true</isExposed>
  <targets>
    <target>lightning__AppPage</target>
    <target>lightningStatic__Email</target>
    <target>lightning__HomePage</target>
  </targets>
</LightningComponentBundle>
```

The `lightningStatic__Email` target adds properties to your component. The properties added to the component are `Boolean`, `Color`, `Integer`, `String`, `HorizontalAlignment`, and `VerticalAlignment`. Access the properties in the component’s template.


```html
<template>
  <table …>
    <tr valign={valign}>
      <td>{content}</td>
    </tr>
  </table>
</template>
```

Declare the properties in the component’s `js-meta.xml` file like the example for vertical alignment.

```xml
<!-- sampleCustomComponent.js-meta.xml -->
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>53.0</apiVersion>
  <isExposed>true</isExposed>
  <targets>
    <target>lightning__AppPage</target>
    <target>lightningStatic__Email</target>
    <target>lightning__HomePage</target>
  </targets>
  <targetConfigs>
    <targetConfig targets="lightningStatic__Email">
      <property name="buttonAlignment" type="VerticalAlignment" default="middle" />
    </targetConfig>
  </targetConfigs>
  </LightningComponentBundle>
```

Use the following command in the project directory to prepare the metadata package for the custom component. The folder name created is `custompackage`.

```
sf project convert source -d custompackage
```

Deploy the package to a test org. First, create an alias by logging in to an arbitrary org where you want to deploy the package. Use the following command to log in and name the alias.

```
sf org login web -r http://login.salesforce.com -a isvorg
```

Use the following command to deploy the package to the alias you authorized.

```
sf project deploy --metadata-dir -d custompackage -u isvorg
```

You can verify the deployment is complete by logging in to the target org where you deployed. From Setup, in the Quick Find box, enter `Deployment Status`, and then select **Deployment Status**.

The custom components have been deployed. From Setup, in the Quick Find box, enter `Lightning Components`, and then select **Lightning Components**.

Test the components in a target org to verify that the custom component can be used in Email Content Builder.

**See Also**

- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md)
- [`lightningStatic__Email` Target](https://developer.salesforce.com/docs/platform/lwc/reference/targets/targets-lightning-static-email.md)

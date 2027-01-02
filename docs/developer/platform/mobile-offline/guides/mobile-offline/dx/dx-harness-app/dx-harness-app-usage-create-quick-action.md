---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e750f41e12befe50350b9915e6ba5b2884a3da97af8ac0a1a5af0d969b06ce0f
title: Create a Quick Action with an LWC
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-harness-app/dx-harness-app-usage-create-quick-action.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-harness-app-usage-create-quick-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5965bfe2ea76f5e039866f159427cf6b720fed657700bb8a06a6e4934e62584
products:
  - Mobile App
---

# Create a Quick Action with an LWC

**important:** The LWC Offline Test Harness app is being retired. Salesforce no longer supports Test Harness or releases updates or bug fixes for it. To preview, test, and debug your mobile Lightning web components, use virtual device builds of the Salesforce mobile app or Salesforce Field Service. See [Preview Components in the Salesforce Mobile App](https://developer.salesforce.com/docs/platform/mobile-offline/dx-mobile-previews/dx-mobile-previews-salesforce-app.md) and [Debug Your Components with Virtual Device Builds](https://developer.salesforce.com/docs/platform/mobile-offline/dx-debug-mobile-components.md).

Quick actions are an easy way to add and launch your Lightning web components. It’s simple to add them to the Test Harness app.

To create a Quick Action with an LWC, the LWC must have a target of type `lightning__RecordAction` defined in the component’s meta.xml file:

```nolang
<?xml version="1.0" encoding="UTF-8"?>
  <LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>59.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
      <target>lightning__AppPage</target>
      <target>lightning__HomePage</target>
      <target>lightning__RecordAction</target>
    </targets>
  </LightningComponentBundle>
```

After a component is deployed to Salesforce, create a Quick Action that uses it. For details, see [Quick Actions](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_quick_actions) in the _Lightning Web Components Developer Guide_.

**tip:** You don’t need to add Quick Actions to a page layout to see it in Test Harness. The Test Harness app automatically shows all LWC-based Quick Actions for the displayed sObject type.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2d80a14746f32b0062d39c363e8c76d5ddb76f50f42e5b117651d28fd9da66c
title: Component Namespaces
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-namespace.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-namespace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba67cb4969d907aff718a2cabf88d99413cb71ee75593e0911eb5ff2f6abfcd0
products:
  - Salesforce Platform
---
# Component Namespaces

Every component is part of a namespace, which groups related components together and prevents naming conflicts with components from another namespace. The default namespace is `c`.

To reference your own components, always code with the `c` namespace prefix. Use `c` regardless of where the code is running: in an org with or without a namespace, in a managed or unmanaged package.

Within an HTML template, to reference a component in the `lightning` namespace, use `<lightning-component-name>`. A hyphen character (`-`) separates the namespace from the component name.

A unique namespace prefix is required if you plan to make your components available in a managed package. When users install the managed package, the components can be referenced using that namespace prefix.

When you enable Lightning Web Security (LWS) in your org, your component can reference code in namespaces other than `c` and `lightning`. See [Components From Different Namespaces](#components-from-different-namespaces).

## Example: Use Components from `lightning` and `c` Namespaces

This component uses `lightning-card`, which is a base component in the `lightning` namespace that's part of the Lightning Platform. The `lightning-card` component contains `c-contact-tile`, which is a custom component that's in the same project as the `compositionBasics` component.

```lwc
// compositionBasics.html
<template>
  <lightning-card title="CompositionBasics" icon-name="custom:custom57">
    <div class="slds-m-around_medium">
      <c-contact-tile contact={contact}></c-contact-tile>
    </div>
  </lightning-card>
</template>
```

Within a JavaScript class, to use a resource from an API module component (sometimes called a service component or a library), import the resource from its `namespace/module`. The forward slash character (`/`) separates the namespace from the module name.

```lwc
// example.js
import { LightningElement } from 'lwc';

import { MyNamedExport } from 'c/commonUtils';
import MyDefaultExport from 'c/commonUtils';

export default class Example extends LightningElement {}
```

## Components from Different Namespaces

To protect customer data, LWC previously didn’t support the use of components and API modules from different namespaces. Your custom components could only use components and modules from the default `c` namespace and the base components in the `lightning` namespace. This restriction remains in effect when the legacy Lightning security architecture, Lightning Locker, is enabled. Lightning Locker is enabled when LWS is not enabled.

If you [enable Lightning Web Security (LWS)](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-enable.html), you can include Lightning web components and modules from namespaces other than `lightning` and `c` in your custom components. The components from other namespaces must be deployed in the org to make them available to your component. For example, components from another developer that you install from a managed package use the developer’s namespace prefix in your organization.

LWS enables you to use components from different namespaces by virtually isolating code to its own namespace. This isolation prevents components from accessing data that belongs to another namespace, while still allowing code from different namespaces to interact.

## Example: Use Components from Different Namespaces With LWS Enabled

Here’s an example that includes a component from the [Lightning Messaging Utility](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3A00000G12j9UAB&tab=d), which was installed from AppExchange. The example `crossNamespace` component is in the `c` namespace and uses the component in the `ltngmu` namespace.

```lwc
// crossNamespace.html
<template>
  <lightning-card>
     <div class="slds-p-around_small">
     <p>Message displayed using Lightning Messaging Utility:</p>
     <ltngmu-lwc-messaging-utility
        message-type="inline"
        show-message="true"
        message-body="hello!"
        message-variant="success"
        show-icon="true"
        icon-name="utility:check"
      ></ltngmu-lwc-messaging-utility>
    </div>
  </lightning-card>
</template>

```

## Namespace Considerations

Consider these guidelines when you're working with a namespace.

- A custom Lightning web component can't access a Lightning web component or module in a custom namespace when running in an org that’s using Lightning Locker instead of LWS.
- A custom Lightning web component can access Lightning web components and modules only in the `c` and `lightning` namespaces when running in an org that’s using Lightning Locker instead of LWS.
- A custom Lightning web component and a custom Aura component in the same namespace can't have the same name, whether the org uses Lightning Locker or LWS.

**See Also**

- [_Salesforce DX Developer Guide_: Understanding Namespaces](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_unlocked_pkg_plan_namespaces.htm)

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdaffd126e86c5248ed485e9d1ce4f25e9590fb7b16739621b293f15b03bc490
title: Check Permissions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-get-permissions.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-get-permissions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 075d083cf22c286525d0eae2fe48b690cb5e6b2ec06b82e51e88e26cce6d2a6c
products:
  - Salesforce Platform
---
# Check Permissions

Import Salesforce permissions from the `@salesforce/userPermission` and `@salesforce/customPermission` scoped modules. Customize a component’s behavior based on the permissions of the context user.

**tip:** See the `miscPermissionBasedUI` recipe in the [lwc-recipes repo](https://github.com/trailheadapps/lwc-recipes/tree/master/force-app/main/default/lwc/miscPermissionBasedUI).

To check whether a user has a permission, import a static reference to the permission and evaluate whether it’s `true` or `undefined`.

```javascript
import hasPermission from "@salesforce/userPermission/PermissionName";
```

Checking for a custom permission has a similar syntax. Don't use a namespace with the permission name if you reference a custom permission from a component in the same namespace as the permission, including the default namespace.

```javascript
import hasPermission from "@salesforce/customPermission/PermissionName";
```

If the custom permission was installed from a managed package, prepend the namespace followed by `__` to the permission name.

```javascript
// For a custom permission installed from a managed package only
import hasPermission from "@salesforce/customPermission/namespace__PermissionName";
```

The name of the static reference is your choice. We chose the format `has{Permission}` to indicate that the reference contains a boolean.

This sample checks whether the current user has the ViewSetup standard permission.

```javascript
// app.js
import { LightningElement } from 'lwc';
import hasViewSetup from '@salesforce/userPermission/ViewSetup';

export default class App extends LightingElement {
    get isSetupEnabled() {
        return !hasViewSetup;
    }

    openSetup(e) {...}
}
```

If the user has the permission, `!hasViewSetup` results in the `disabled` attribute evaluating to `false`, so the button is not disabled.


```html
<!-- app.html -->
<template>
  <setup-panel-group>
    <setup-button disabled={isSetupEnabled} onclick={openSetup}></setup-button>
  </setup-panel-group>
</template>
```

This sample checks whether the current user has the ViewReport custom permission installed from a managed package with the `acme` namespace.

```javascript
// app.js
import { LightningElement } from "lwc";
import hasViewReport from "@salesforce/customPermission/acme__ViewReport";

export default class App extends LightingElement {
  get isReportVisible() {
    return hasViewReport;
  }
}
```

If the user has the permission, the component displays the `expense-report` component .


```html
<!--– app.html -->
<template>
  <common-view></common-view>

  <template lwc:if={isReportVisible}>
    <c-expense-report></c-expense-report>
  </template>
</template>
```

**tip:** Replace any cases where a parent Aura component references permissions dynamically with a static reference in the Lightning web component. The static reference is more efficient because it does not require a network call.

**See Also**

- [_Second-Generation Managed Packaging Developer Guide_: Create and Register Your Namespace](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_create_namespace.htm)
- [_Salesforce Help_: Custom Permissions](https://help.salesforce.com/articleView?id=custom_perms_overview.htm)
- [@salesforce Modules](https://developer.salesforce.com/docs/platform/lwc/reference/reference-salesforce-modules.md)

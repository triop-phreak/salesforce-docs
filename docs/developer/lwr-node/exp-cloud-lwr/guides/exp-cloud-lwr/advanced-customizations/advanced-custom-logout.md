---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d061327871cc49103135f0f34f35babd80b3490faacdff24b8969a0e2237fe4
title: Create a Logout Link Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/advanced-customizations/advanced-custom-logout.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/advanced-custom-logout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cecaca2dd27e06de42fe272664a6fb9d3a55f9e14a8b8ce657f8220061eedce7
products:
  - Experiences
---

# Create a Logout Link Component

To log out your users, you can create a custom logout link component.

**tip:** See examples for a logout link and profile menu in `codeSamples/salesforceScopedModules/force-app/main/default/` in the [code sample files](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/intro/intro-resources.md#code-sample-files).

To log out your users, redirect them to the `[/SITE_PREFIX]/secur/logout.jsp` path where _[/sitePrefix]_ is your site’s base path (without the `/s`). If your site doesn’t use a prefix, use an empty string.

Here’s an example of a component that only displays the logout link when a user is authenticated.

```javascript
<template>
    <template if:false={isGuest}>
        <a href={logoutLink}>Logout</a>
    </template>
</template>
```

```javascript
import { LightningElement, api } from "lwc";
import isGuest from "@salesforce/user/isGuest";
import basePath from "@salesforce/community/basePath";

export default class Logout extends LightningElement {

    get isGuest() {
        return isGuest;
    }

    get logoutLink() {
        const sitePrefix = basePath.replace("/", "");
        return '/${sitePrefix}/secur/logout.jsp';
    }
}
```

Alternatively, you can make calls to the provided system Apex classes to get the login and logout links.

```javascript
import getLogoutUrl from '@salesforce/apex/applauncher.IdentityHeaderController.getLogoutUrl';
import getLoginUrl from '@salesforce/apex/system.Network.getLoginUrl';
```

By default, users are redirected to the login page after logging out. You can configure the logout page URL in Experience Workspaces under **Administration** | **Login & Registration** | **Logout Page URL**.


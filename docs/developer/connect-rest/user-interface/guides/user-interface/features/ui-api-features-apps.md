---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3877ba61063e86571a22d3289b456336dbb26a3e4cd08d8d0a1becb72fa954d4
title: Manage Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/features/ui-api-features-apps.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-apps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c2e08e33114e8bc0585e92be90497053d07f2d571dc67442c14878401df6577
products:
  - Salesforce Platform
---

# Manage Apps

An app is a collection of items that work together to serve a particular function. Salesforce apps come in two flavors: Classic apps and Lightning apps. Classic apps are created and managed in Salesforce Classic. Lightning apps are created and managed in Lightning Experience. Admins customize both types of apps to match the way users work.

Classic apps are a collection of standard and custom tabs, including most standard objects, custom objects, Visualforce tabs, Lightning component tabs, Canvas apps via Visualforce tabs, and web tabs. In Salesforce Classic, users use tabs to access objects, like accounts and leads. Tabs also serve up other features, such as the Home page or Chatter.

Lightning apps are a collection of items that include everything from the Classic apps list, plus Lightning page tabs, and utilities like Sales Dialer. In Lightning apps, admins customize the app’s logo and enhance branding by customizing the color of the navigation bar. Navigation in Lightning Experience is similar to navigation in Salesforce Classic, but with some improvements. In Lightning Experience, users can complete actions and access recent records and lists directly from the navigation bar. Users can also switch between apps that have custom colors and branding.

Users can also personalize which items appear in their navigation bar in Lightning Experience or tabs in Salesforce Classic. Although users can’t completely override the navigation created by admins, they can add and reorder items or tabs from their view. In addition, in Lightning Experience, users can add Favorite items directly to their navigation bar.

Using these App resources, you can get a list of apps, items from an app, and the presentation data for a user’s navigation.

To return metadata for a list of all apps for the current user, use this [resource](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Apps/operation/getAccessibleApps).

```nolang
GET /ui-api/apps
```

To return metadata about a specific app, use this [resource](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Apps/operation/getAppByID).

```nolang
GET /ui-api/apps/${appId}
```

To return metadata about a specific app, and save the app as the last accessed app for the user, use this [resource](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Apps/operation/setSelectedApp).

```nolang
PATCH /ui-api/apps/${appId}
```

To return metadata about the app the current user last selected, or sees by default, use this [resource](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Apps/operation/getSelectedApp).

```nolang
GET /ui-api/apps/selected
```

To return metadata about a user’s personalized navigation, use this [resource](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Apps/operation/getUserNavItems).

```nolang
GET /ui-api/apps/${appId}/user-nav-items
```

To return metadata for a list of all navigation tabs for the current user, use this [resource](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Apps/operation/getNavItems).

```nolang
GET /ui-api/nav-items
```

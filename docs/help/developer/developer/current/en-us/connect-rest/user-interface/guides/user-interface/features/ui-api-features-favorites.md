---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 614492ae7ba88ed17bad476ade44c304786c6d1586a1a190b861a512def3cce2
title: Manage Favorites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/features/ui-api-features-favorites.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-favorites.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adce79ce219d2728570c5c64724edf954dde00d3e3c5883440873921ced6b6c2
products:
  - Salesforce Platform
---

# Manage Favorites

Favorites let users access frequently used pages in Salesforce. Use User Interface API Favorites resources to manage favorites.

You can create, get, delete, and update favorites, update all favorites at once, and update favorite usage information, for example, the number of times a favorite was clicked. Responses return all fields required to render favorites.

This request returns all the favorites of the context user.

```nolang
GET /ui-api/favorites
```

```nolang

{
  "favorites" : [ {
    "accessCount" : 1,
    "iconColor" : "FCB95B",
    "iconUrl" : "https://.../img/icon/t4v35/standard/opportunity_120.png",
    "id" : "0MVR00000004GGlOAM",
    "lastAccessDate" : "2017-08-07T18:51:54.000Z",
    "name" : "My Best Opportunities",
    "objectType" : "Opportunity",
    "sortOrder" : 1,
    "subtitle" : "Opportunities",
    "target" : "00BR0000000tTTwMAM",
    "targetType" : "ListView"
  }, {
    "accessCount" : 1,
    "iconColor" : "A094ED",
    "iconUrl" : "https://.../img/icon/t4v35/standard/contact_120.png",
    "id" : "0MVR00000004FOPOA2",
    "lastAccessDate" : "2017-07-21T21:35:27.000Z",
    "name" : "John Doe",
    "objectType" : "Contact",
    "sortOrder" : 2,
    "subtitle" : "Contact",
    "target" : "003R0000001bivAIAQ",
    "targetType" : "Record"
  }, {
    "accessCount" : 1,
    "iconColor" : "f6707b",
    "iconUrl" : "https://.../img/icon/t4v35/custom/custom84_120.png",
    "id" : "0MVR000000004D5OAI",
    "lastAccessDate" : "2017-08-11T17:24:01.000Z",
    "name" : "Trend Board",
    "objectType" : "TabDefinition",
    "sortOrder" : 3,
    "subtitle" : "Tab",
    "target" : "Trend_Board",
    "targetType" : "Tab"
  }, {
    "accessCount" : 1,
    "iconColor" : "F88962",
    "iconUrl" : "https://.../img/icon/t4v35/standard/lead_120.png",
    "id" : "0MVR00000004GOpOAM",
    "lastAccessDate" : "2017-08-11T17:24:24.000Z",
    "name" : "Leads to Follow Up on",
    "objectType" : "Lead",
    "sortOrder" : 4,
    "subtitle" : "Leads",
    "target" : "Lead",
    "targetType" : "ListView"
  } ]
}
```

Adding a favorite to the top of the list is as easy as knowing what type of favorite it is and how to identify it. For example, to add an Account as a favorite, add it as a Record favorite using its ID. To insert it at the beginning of the list, explicitly set the `sortOrder` to `1`, otherwise it’s inserted at the end of the list.

```nolang
POST /ui-api/favorites?target=001R0000002LBXUIA4&targetType=Record&sortOrder=1
{
  "accessCount" : 1,
  "iconColor" : "7F8DE1",
  "iconUrl" : "https://.../img/icon/t4v35/standard/account_120.png",
  "id" : "0MVR000000004DFOAY",
  "lastAccessDate" : "2017-08-11T19:26:04.000Z",
  "name" : "Global Media",
  "objectType" : "Account",
  "sortOrder" : 1,
  "subtitle" : "Account",
  "target" : "001R0000002LBXUIA4",
  "targetType" : "Record"
}

```

To track how often a user accesses a particular favorite, make a patch request using the favorite's ID and see the `accessCount` increment and the `lastAccessDate` update.

```nolang
PATCH /ui-api/favorites/0MVR000000004DFOAY/usage
{
  "accessCount" : 2,
  "iconColor" : "7F8DE1",
  "iconUrl" : "https://.../img/icon/t4v35/standard/account_120.png",
  "id" : "0MVR000000004DFOAY",
  "lastAccessDate" : "2017-08-11T19:31:17.416Z",
  "name" : "Global Media",
  "objectType" : "Account",
  "sortOrder" : 1,
  "subtitle" : "Account",
  "target" : "001R0000002LBXUIA4",
  "targetType" : "Record"
}
```

Removing a favorite is as easy and requires using the favorite's ID again.

```nolang
DELETE /ui-api/favorites/0MVR000000004DFOAY
```

To reorder or rename your favorites, you have some options. The first option is to individually update each favorite one by one. When reordering this way, the server automatically updates the sort order of affected favorites in the list so the sort order stays consistent. The second and more useful option is to reorder, rename, and delete favorites in a single request. This option is useful for building an edit dialog where the user can rename some favorites, delete others, and reorder whichever they choose. All these changes can then be made in a single request.

```nolang
PUT /ui-api/favorites/batch
```

Here’s the input for the PUT request:

```nolang
{
  "favorites" : [
    {
      "id": "0MVR00000004GOpOAM"
    },
    {
      "id": "0MVR00000004GGlOAM",
      "name": "Top Opportunities"
    },
    {
      "id": "0MVR000000004D5OAI"
    }
  ]
}
```

Here’s the response for the PUT request:

```nolang
{
  "favorites" : [ {
    "accessCount" : 1,
    "iconColor" : "F88962",
    "iconUrl" : "https://.../img/icon/t4v35/standard/lead_120.png",
    "id" : "0MVR00000004GOpOAM",
    "lastAccessDate" : "2017-08-11T17:24:24.000Z",
    "name" : "Leads to Follow Up",
    "objectType" : "Lead",
    "sortOrder" : 1,
    "subtitle" : "Leads",
    "target" : "Lead",
    "targetType" : "ListView"
  }, {
    "accessCount" : 1,
    "iconColor" : "FCB95B",
    "iconUrl" : "https://.../img/icon/t4v35/standard/opportunity_120.png",
    "id" : "0MVR00000004GGlOAM",
    "lastAccessDate" : "2017-08-07T18:51:54.000Z",
    "name" : "Top Opportunities",
    "objectType" : "Opportunity",
    "sortOrder" : 2,
    "subtitle" : "Opportunities",
    "target" : "00BR0000000tTTwMAM",
    "targetType" : "ListView"
  }, {
    "accessCount" : 1,
    "iconColor" : "f6707b",
    "iconUrl" : "https://.../img/icon/t4v35/custom/custom84_120.png",
    "id" : "0MVR000000004D5OAI",
    "lastAccessDate" : "2017-08-11T17:24:01.000Z",
    "name" : "Trend Board",
    "objectType" : "TabDefinition",
    "sortOrder" : 3,
    "subtitle" : "Tab",
    "target" : "Trend_Board",
    "targetType" : "Tab"
  } ]
}
```

In this single request, we deleted our contact John Doe, moved Leads to Follow Up to the top of the list, and we renamed My Best Opportunities to Top Opportunities.

**See Also**

- [Favorites](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Favorites)

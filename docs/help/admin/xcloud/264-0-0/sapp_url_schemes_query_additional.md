---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b03918ebaa73076f2a84b71fd0cee4a6c44ea41ad261c45a5b55dc59fea5377
title: Additional Query Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sapp_url_schemes_query_additional.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sapp_url_schemes_query_additional.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 458af3fb23cb90ef6258979c4b525cd8090ddad580373d38cdfeddb6b9a74f35
description: Salesforce Mobile app URL schemes support additional, optional query parameters. These parameters let you create links for users who belong to multiple organizations or Experience Cloud sites such that they can be correctly redirected.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Additional Query Parameters

Salesforce Mobile app URL schemes support additional, optional query parameters. These parameters let you create links for users who belong to multiple organizations or Experience Cloud sites such that they can be correctly redirected.

The additional query parameters append to the Salesforce URL scheme format:

```
<scheme_name>://sObject/<id>/<action>?<query_parameter>
```

## Query Parameters

Query parameter values are required for an optimal experience when navigating users via URL schemes.

The more query parameters are appended to URL schemes, the more accurately users can be redirected. If no query parameters are appended to URL schemes, the likelihood of users getting misdirected increases.

- `s1oid=<orgID>`: The `orgID` is the organization ID of the organization that contains the content. If users are logged in to the same org ID, they are directed to the content. If users aren’t logged in to the same org ID, they are redirected to the login screen.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)
    
    Note If users aren’t logged in to the same org ID on Android, they aren't redirected to the login screen.
- `s1nid=<networkID>`: The `networkID` is the network ID for the Experience Cloud site that contains the content. The network ID is null if the site is internal or no site is specified. Users are directed to the correct site after the org ID is validated.
- `s1uid=<userID>`: The `userID` is the user ID of the user who has access to the data. If a user with a different `userID` than the one defined in the query parameter has access to the same org or site, that user gets redirected to the same data.
- `iosoru=<URL>`: The `URL` is the address where the Salesforce mobile app prompts to redirect users if it can’t direct them to the intended URL scheme.

## View a Record in a Specific Organization

Use this URL scheme to navigate to a specific org and view a record detail page.

```
<scheme_name>://sObject/<id>/view?s1oid=<orgID>
```

This example navigates to an Account detail page in a specific org:

```
salesforce1://sObject/001D000000Jwj9v/view?s1oid=00DT00000000ABC
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)

Note If the user isn’t logged in to the specified org, the user is redirected to the login screen. The user must have permission to view the record.

## Edit a Record in a Specific Organization and Experience Cloud Site

Use this URL scheme to navigate to a specific org, Experience Cloud site, and edit page for a record.

```
<scheme_name>://sObject/<id>/edit?s1oid=<orgID>&s1nid=<networkID>
```

This example navigates to an Account detail page:

```
salesforce1://sObject/001D000000Jwj9v/view?s1oid=00DT00000000ABC&s1nid=00UT00000000XYZ
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)

Note If the user isn’t logged in to the specified org or site, the user is redirected to the login screen. The user must have permission to edit the record.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc6db4f3c901d738e5a614b79807f7909201353961dd45dba299a7fd409534a3
title: External Activity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/extensibility/external-activity-guide.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/external-activity-guide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0569dfbbea2b2b82ac33a8055d63e7cc2053d52888ba35fc5d7bdc4b8b8d941
products:
  - Marketing Cloud Account Engagement
---
# External Activity

After you set up an extension, submit a request to create an activity type record. Then, submit a request to pass prospect activities to Account Engagement as they occur.

## Considerations

Keep these considerations in mind when working with External Activity.

- Before you work with external activities, review the [considerations in Salesforce Help](https://help.salesforce.com/s/articleView?id=sf.pardot_external_activity_considerations.htm).
- The `DeveloperName` field from the MarketingAppExtension endpoint maps to the extension field on the external-activities endpoint used to submit the activity.
- The DeveloperName field from the MarketingAppExtActivity endpoint maps to the type field on the external-activities endpoint used to submit the activity.
- To submit activities, the `IsActive` field on the activity type and extension must be set to `True`. To set the `IsActive` field, select **Active in Automations** on each record in Setup.
- We recommend waiting to make an activity type active until you’re ready to begin using them.
- Activities are only submitted to the business unit assigned to the extension. Changing the business unit can affect your integration.

## External Activity Authentication

To work with external activities, authenticate to Account Engagement API and Tooling API using OAuth. Make sure that the appropriate OAuth Scopes are set up in your connected app:

- **Access Account Engagement services (pardot_API)**
- **Manage user data via APIs (API)**

To minimize the number of times you have to authenticate, grant new access tokens as they expire by adding the **Perform requests on your behalf anytime (refresh_token, offline_access)** scope.

## Configure an External Activity

To add an activity type to your marketing app extension, send a POST request to the `MarketingAppExtActivity` endpoint. In this example, we configure an activity type “registered” for the extension we set up in the Marketing App Extensions section.

```
POST /services/data/v55.0/tooling/objects/MarketingAppExtActivity HTTP/1.1
Host: YOUR_DOMAIN
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
Cookie: YOUR_COOKIE_ID CookieConsentPolicy=0:0
Content-Length: 187
{
  "DeveloperName": "registered",
  "MasterLabel": "Registered for Webinar",
  "MarketingAppExtensionId" : "01234567890123MAA",
  "IsActive" : "true",
  "Description": "An event for registration"
}
```

A successful request returns an `201 Created` response.

## Submit External Activity Data

To submit activity data, send a POST request to the `/api/v5/external-activities` endpoint.

```
POST /api/v5/external-activities HTTP/1.1
Host: <PARDOT_ENVIRONMENT_URL>
Authorization: Bearer <TOKEN>
Content-Type: application/json
Content-Length: 107
{
  "extension": "webinar",
  "type": "registered",
  "email": "demo@test.com",
  "value": "Webinar 2"
}
```

**note:** - The extension value in the example is the DeveloperName returned from the Marketing App Extension response.
- The type value in the example is the DeveloperName returned from the Marketing App Extension Activity Type response.

## See Also

- _Trailhead_: [Extensibility Features for Account Engagement](https://trailhead.salesforce.com/content/learn/modules/pardot-external-activities-quick-look)

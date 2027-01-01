---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c06910e00192624c9c1bb2973b6fc6d288e9c7e85db033b24ef505c0d47bf77c
title: Authenticate to Your Trailhead Playground Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/crm-analytics/guides/crm-analytics/concept/authenticate-to-your-trailhead-playground-org.md
canonical_url: https://developer.salesforce.com/docs/platform/crm-analytics/guide/authenticate-to-your-trailhead-playground-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ac9a179a428abbc0ac25235572dd50b4c5adb4b74afe8b85c47ee6d58ff371b
products:
  - CRM Analytics
---

# Authenticate to Your Trailhead Playground Org

After configuring the connected app, you must authorize your user with the connected app.

## Authorize the app

Construct a URL by using this format.

```nolang
YOUR_ORG_URL/services/oauth2/authorize?response_type=code&client_id=YOUR_CONSUMER_KEY&scope=api refresh_token offline_access &redirect_uri=https://oauth.pstmn.io/v1/callback
```

- `YOUR_ORG_URL` is the fully qualified instance URL.
- `YOUR_CONSUMER_KEY` is the consumer key noted when you set up the connected app.

Next, paste the URL into a browser and execute it, and then select **Allow** for each of the scopes requested in the modal that appears. If you receive an alert from the callback, select **Open Postman.**. To verify that everything is authorized, from Setup, in the box, enter `Connected Apps OAuth Usage`, and confirm that you see your connected app with a user count of 1.

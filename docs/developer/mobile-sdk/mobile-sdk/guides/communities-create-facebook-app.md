---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74dbeb46d3dd954fa87d1922f79f0067054ffbabde1fbd6a950186c91b7d26a0
title: Create a Facebook App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/communities-create-facebook-app.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-create-facebook-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78dc594332d74a54339ab210865688d1e174360d767254431fe0beded5e1164e
products:
  - Mobile App
---
# Create a Facebook App

To enable Experience Cloud site logins through Facebook, start by creating a Facebook app.

A Facebook app is comparable to a Salesforce external client app or connected app. It is a container for settings that govern the connectivity and authentication of your app on mobile devices.

1.  Go to [developers.facebook.com](https://developers.facebook.com).

2.  Log in with your Facebook developer account, or register if you’re not a registered Facebook developer.

3.  Go to **Apps** | **Create a New App**.

4.  Set display name to “FineApps Experience Cloud Site Test”.

5.  Add a Namespace, if you want. Per Facebook’s requirements, a namespace label must be twenty characters or less, using only lowercase letters, dashes, and underscores. For example, “my_fb_goodapps”.

6.  For Category, choose **Utilities**.

7.  Copy and store your App ID and App Secret  for later use.

You can log in to the app using the following URL:

`https://developers.facebook.com/apps/<App ID>/dashboard/`

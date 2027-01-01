---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 134f0e39e28f3d59f3d9c658e9b76b551e31ad6009f5f666f24f97b65eb2e37e
title: Considerations Before Changing Your Experience Cloud Site URL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_commun_url_change.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_url_change.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38a203aa04b0857e9e98cd0260c25f0d997cad3881a3e8b3e83128ffcfc57f45
description: Before updating the Experience Cloud site URL for your branded Experience Cloud app, review the potential impacts of making the change.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Considerations Before Changing Your Experience Cloud Site URL

Before updating the Experience Cloud site URL for your branded Experience Cloud app, review the potential impacts of making the change.

General Considerations

Keep these considerations in mind when changing the Experience Cloud site URL through Mobile Publisher.

- Changing the Experience Cloud site URL requires a new submission, build, and distribution of the updated branded Experience Cloud app.
- Use the final branded App Name in a test project since the App Name gets tied to the Experience Cloud site URL (not the site).
- Submit a beta app request when you know the final Experience Cloud site URL.
- Work closely with your Experience Cloud site admins to ensure there’s no last-minute changes to the Experience Cloud site URL.
- Use CDN for content storage and distribution that’s geographically closer to your users. CDN changes the URL for the Experience Cloud site.
- Avoid making any URL changes after the Mobile Publisher for Experience Cloud app is live.
- For orgs with multiple Experience Cloud sites, changing site URLs can cause deep linking issues to other Experience Cloud sites.
- URL validation now includes both the domain and the specific Experience Cloud site path on Android and iOS. If you change your site path, update your URL Management configuration and test link behavior on both platforms to ensure links to your site and to other sites on the same domain open as expected.

Testing Considerations

Keep these considerations in mind on how changing the Experience Cloud site URL can affect testing.

- Sandbox URLs can change after a sandbox refresh, so keep this possibility in mind. If the sandbox URL changes, a new beta app submission is required with the updated sandbox URL.
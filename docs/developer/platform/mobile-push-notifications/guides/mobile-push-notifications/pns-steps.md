---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 513ba8f0095ded24879fe5d90fae1a6d7532ec481146060d4ff5f8a50b4d2848
title: Steps for Implementing Mobile Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-steps.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-steps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92f078f5b8e086b2e059299bb5a874980cd97a0d31d6e0cfb13211e200dbe91f
products:
  - Mobile App
---

# Steps for Implementing Mobile Notifications

To implement mobile notifications, you configure each of the participating technologies.

- **[Step 1. Developer Registration with Mobile OS Vendors](https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-dev-registration.md)**


    This step asks the OS vendor to be prepared to handled Salesforce push notifications sent to your app. Developer registration also provides some information you’ll need to finish configuring your Salesforce external client app.

- **[Step 2. Creating an External Client App](https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-create-external-client-app-overview.md)**


    Once you’ve registered your mobile app with the OS vendor’s push service, the next step is to create an external client app in Salesforce.

- **[Step 3. Configure Your Mobile SDK App](https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-client-app.md)**


    In your Mobile SDK app, implement push notification protocols required by Salesforce and the device OS provider.

- **[Step 4. Packaging Components for Customer Organizations](https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-packaging.md)**


    To distribute the Apex triggers and the external client app to customers, partners can create a managed package.

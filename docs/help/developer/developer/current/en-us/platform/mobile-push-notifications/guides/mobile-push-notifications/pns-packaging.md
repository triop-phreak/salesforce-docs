---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2cbf6392b6bb4ebd93b81509a2df26f291a61215211e040a957f5a8664dddd2
title: Step 4. Packaging Components for Customer Organizations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-push-notifications/guides/mobile-push-notifications/pns-packaging.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-push-notifications/guide/pns-packaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29b2a9fe79dee7835966a63fc15ec7ecea44762398549efc70f8bdc2277a22fd
products:
  - Mobile App
---

# Step 4. Packaging Components for Customer Organizations

To distribute the Apex triggers and the external client app to customers, partners can create a managed package.

When customers install your managed package, they will be able to send push notifications to the external client app from their organizations when certain events occur on Salesforce records, such as updating records.

Customers who install a managed package containing a external client app provided by a partner can't write their own Apex triggers to send push notifications to the external client app. This is to safeguard the partner's registration with the mobile OS vendor from abuse.

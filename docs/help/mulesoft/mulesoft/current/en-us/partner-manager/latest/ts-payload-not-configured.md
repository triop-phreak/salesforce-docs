---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3fdce4dd2d909364100f82cf2f4d75f8f05f2f7afef4b0879e3b352d06193886
title: You cannot deploy this message flow because the payload storage is not properly configured
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/ts-payload-not-configured.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/ts-payload-not-configured
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 25dbf0dc5cf4d23636efb3cb743fb05e1f8ef39d0e9cb455252f2d7514397eae
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# You cannot deploy this message flow because the payload storage is not properly configured

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## Cause

You have not configured the Payload Storage.

## Solutions

If your payload storage is configured, verify that it is active:

1.  From within Anypoint Partner Manager, select your `hostname` profile.

2.  Scroll down to Payload storage and click **Edit**.

3.  Review your payload storage configuration and status.

4.  If your payload storage is not configured, configure it as described in
    [Configuring a Payload Storage API](https://docs.mulesoft.com/partner-manager/latest/setup-payload-storage-api).

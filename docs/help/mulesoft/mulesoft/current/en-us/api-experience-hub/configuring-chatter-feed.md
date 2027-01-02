---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3749da53fa2660b04c10578ac13ced8536482d98caba7be56300b8a82ec1d8d8
title: Configuring Chatter Feed Tracking
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-experience-hub/configuring-chatter-feed.md
canonical_url: https://docs.mulesoft.com/api-experience-hub/configuring-chatter-feed
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 918a3b7b16c647983541774ab0da95c831159ec248fa6561c2259ea737f71523
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
---
product: API Experience Hub
---

# Configuring Chatter Feed Tracking

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To engage with your portal community, add Chatter Feed tracking. Chatter tracking enables portal
members to create discussions about services, get real-time updates and notifications, seek expert
advice, and review relevant discussions.

For existing portals, you must add the Feed and Feed Publisher components manually using the
Experience Builder.

## Enable Feed Tracking

1.  In Salesforce, click **Setup**.

2.  In the **Quick Find** box, enter **feed tracking** and click **Feed Tracking**.

3.  Click **Community Asset** and **Enable Feed Tracking**.

4.  Click **Save**.

## Add Feed Components For Existing Portals

To add Feed components for existing portals:

1.  Navigate to the Builder.

2.  In **Preview** mode, on the **API details** page, click **Back to Builder**.

3.  Click **Components**, then click the **Tab Layout (New)** component.

4.  In the **Tab Layout (New)** dialog, click **Add**.

5.  In the **Tab Name** field, enter **Feedback and discussions** or any name for the tab and then
    click **Save**.

6.  Click **Save**.

7.  Click **Components** and enter **Feed** in the **Search** box.

8.  Drag the **Feed** and **Feed Publisher** components into the **Tab Layout (New)** area for
    **Feedback and discussions**.

## See Also

- [common-builder-customizations.adoc#configure-feed-component](https://docs.mulesoft.com/api-experience-hub/common-builder-customizations#configure-feed-component)

- [common-builder-customizations.adoc#configure-feed-publisher-component](https://docs.mulesoft.com/api-experience-hub/common-builder-customizations#configure-feed-publisher-component)

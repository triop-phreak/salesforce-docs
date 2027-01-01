---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: facafdb5a659c9f243bda0ac378ba6715fc6e7a3644108c7e17d25ca765487f4
title: Create Logout Event Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_auth_create_logout_event_trigger.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_auth_create_logout_event_trigger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f322af36b3e5eab57c02b3fac42035f2472ce1df3f892fa5f23608c9b3318313
description: If the LogoutEventStream object is available to your org, you can create Apex triggers that respond to security logout events from your org’s UI.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create Logout Event Triggers

If the LogoutEventStream object is available to your org, you can create Apex triggers that respond to security logout events from your org’s UI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

When LogoutEventStream is enabled, Salesforce publishes logout events when users log out from the UI. You can add an Apex trigger to subscribe to those events. You can then implement custom logic during logout. For example, you can revoke all refresh tokens for a user at logout.

Timeouts don't cause a LogoutEventStream object to be published. An exception is when a user is automatically logged out of the org after their session times out because the org has the **Force logout on session timeout** setting enabled. In this case, a logout event is recorded. However, if users close their browser during a session, regardless of whether the **Force logout on session timeout** setting is enabled, a logout event isn't recorded.

1. From Setup, enter Event Manager in the Quick Find box, then select **Event Manager**.
2. Next to Logout Event, click the dropdown, and select **Enable Streaming**.
3. Create Apex triggers that subscribe to logout events.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example

In this example, the subscriber inserts a custom logout event record during logout.

```java
trigger LogoutEventTrigger on LogoutEventStream (after insert) { 
  LogoutEventStream event = Trigger.new[0];
  LogoutEvent__c record = new LogoutEvent__c();
  record.EventIdentifier__c = event.EventIdentifier;
  record.UserId__c = event.UserId;
  record.Username__c = event.Username;
  record.EventDate__c = event.EventDate;
  record.RelatedEventIdentifier__c = event.RelatedEventIdentifier;
  record.SessionKey__c = event.SessionKey;
  record.LoginKey__c = event.LoginKey;
  insert(record);
}
```
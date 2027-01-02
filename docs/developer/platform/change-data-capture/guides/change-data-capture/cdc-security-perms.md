---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0507bf8aa5e321576a4c4db990609973a340eed003d8ccea493449440d5ea8d1
title: Required Permissions for Change Event Subscribers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-security-perms.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-perms.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19f3e32bf9eb124401d85814c0a3f8185177bd4adf8d4be40a44c1559389d899
products:
  - Salesforce Platform
---

# Required Permissions for Change Event Subscribers

Change Data Capture ignores sharing settings and sends change events for all records of a Salesforce object. To receive change events on a channel, the subscribed user must have one or more permissions depending on the entities associated with the change events. The permissions apply to Pub/Sub API and CometD subscribers but not to Apex triggers. Apex triggers run with system privileges under the Automated Process entity, so they don’t require those permissions.

## Change Event Permissions

|To receive change events for|Required permission|
|----------------------------|-------------------|
|A specific standard or custom object:|View All Records for the object|
|User:|View All Users|
|Standard objects that don’t have the View All Records permission, such as Task and Event:|View All Data|
|All entities on a channel:|View All Data (AND View All Users, if User is one of the entities)|

## Permission Enforcement

For the standard `/data/ChangeEvents` channel and custom channels, user permissions are enforced on event delivery. Users can subscribe to the `/data/ChangeEvents` channel or to any custom channel regardless of their entity permissions. Users receive only change events associated with entities for which they have the necessary permissions and don't receive change events they don't have permissions for. If permissions change after subscription, the changes are enforced within 10 minutes for Pub/Sub API subscribers. For CometD subscribers, the changes aren't enforced until you restart the subscription.

For the single-entity standard channels, which include change events for one standard or custom object, user permissions are enforced initially on subscription. If users don't have sufficient permissions for the corresponding object, the subscription is denied and an error is returned. If permissions change after successful subscription and users no longer have access to the entity, they stop receiving the corresponding change events.

For more information about user permissions, see [View All and Modify All Permissions Overview](https://help.salesforce.com/articleView?id=users_profiles_view_all_mod_all.htm&type=5) in *Salesforce Help*.

**See Also**  


-   [Subscription Channels](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-subscribe-channels.md)
-   [*Pub/Sub API Guide*: Channel Membership and User Permission Changes](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/considerations.html#channel-membership-and-user-permission-changes)


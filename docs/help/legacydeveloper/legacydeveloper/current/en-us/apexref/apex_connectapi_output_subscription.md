---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a67ceccd14b2cd4a9554c6adb31ee8ca0139091319f66d9d381b6f7de346f5ce
title: ConnectApi.Subscription
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_subscription.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_subscription.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6945ebda85bd6af3ec70a5a8bef8f9bf7241b9ae71f0302c84a94dc622203274
description: Subscription.
---
# ConnectApi.Subscription

Subscription.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| community | [ConnectApi.​​Reference](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_reference.htm "Reference to a record.") | Information about the Experience Cloud site in which the subscription exists. | 28.0 |
| id | String | Subscription’s 18–character ID. | 28.0 |
| subject | [ConnectApi.Actor](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_actor.htm "Actor.") | Information about the parent, that is, the thing or person being followed. | 28.0 |
| subscriber | [ConnectApi.Actor](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_actor.htm "Actor.") | Information about the subscriber, that is, the person following this item. | 28.0 |
| url | String | Connect REST API URL to this specific subscription. | 28.0 |

#### See Also

- [ConnectApi.FollowerPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_Follower_Page.htm "Page of followers.")
- [ConnectApi.FollowingPage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_following_page.htm "Page of following subscriptions.")
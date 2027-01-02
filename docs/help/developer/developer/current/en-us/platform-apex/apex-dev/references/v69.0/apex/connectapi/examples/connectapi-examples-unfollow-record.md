---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9529a2e963872b1a5b105b035854e0edd7f861ce38a79522daedcc94d4853a68
title: Unfollow a Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/examples/connectapi-examples-unfollow-record.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-unfollow-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b08439c4b1b9dad6fc32a32c2fef4768e393887812b42b1442b93a5d78078dfa
products:
  - Salesforce Platform
---

# Unfollow a Record

Call a method to stop following a record.

When you follow a record such as a user, the call to `ConnectApi.ChatterUsers.follow` returns a `ConnectApi.Subscription` object. To unfollow a record, pass the `id` property of that object to [`deleteSubscription(communityId, subscriptionId)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_Chatter_static_methods.htm#apex_ConnectAPI_Chatter_deleteSubscription).



```apex
ConnectApi.Chatter.deleteSubscription(null, '0E8RR0000004CnK0AU');
```

**See Also**

- [Follow a Record](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-follow-record.md)

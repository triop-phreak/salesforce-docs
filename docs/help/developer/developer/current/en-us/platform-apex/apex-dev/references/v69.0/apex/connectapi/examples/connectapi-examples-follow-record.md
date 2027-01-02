---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57f64bac03f1de24d475090cce7cec610c07f7c37a2d9b6565eef6e26b884cec
title: Follow a Record
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/examples/connectapi-examples-follow-record.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-follow-record.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83a904978f7c5449a6157402e678c0a93f10c9eae0ecf9cc1f9a84ca600a6f14
products:
  - Salesforce Platform
---

# Follow a Record

Call a method to follow a record.

Call [`follow(communityId, userId, subjectId)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterUsers_static_methods.htm#apex_ConnectAPI_ChatterUsers_follow) to follow a record.



```apex
ChatterUsers.ConnectApi.Subscription subscriptionToRecord = ConnectApi.ChatterUsers.follow(null, 'me', '001RR000002G4Y0');
```

**See Also**

- [Unfollow a Record](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-unfollow-record.md)

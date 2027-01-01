---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5382932272c68109d5bccf5bf7430bd5c1731fcb33960d3c6220597e06daa92c
title: Allow Users to See Only Records Owned by Same Profile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/restriction-rules/guides/restriction-rules/examples/restriction-rules-example-profile.md
canonical_url: https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-example-profile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e827c5632188e5cf51145d51f800525749cf1b318124959714a4dbce3cfc3e6
products:
  - Security
---

# Allow Users to See Only Records Owned by Same Profile

This restriction rule allows active users to see only the events owned by users that have the same profile. You can use dot notation to traverse object and field relationships in the `recordFilter` field.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions|

## Tooling API

```nolang
{
    "FullName":"restictionruleeventsprofile",
    "Metadata": {
        "active":true,
        "description":"Allows active users to see only events owned by users of the same profile.",
        "enforcementType":"Restrict",
        "masterLabel":"Events Owned by Same Profile",
        "recordFilter":"Owner:User.ProfileId = $User.ProfileId",
        "targetEntity":"Event",
        "userCriteria":"$User.IsActive = true",
        "version":1
    }
}
```

## Metadata API

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<RestrictionRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <description>Allows active users to see only events owned by users of the same profile.</description>
    <enforcementType>Restrict</enforcementType>
    <masterLabel>Events Owned by Same Profile</masterLabel>
    <recordFilter>Owner:User.ProfileId = $User.ProfileId</recordFilter>
    <targetEntity>Event</targetEntity>
    <userCriteria>$User.IsActive = true</userCriteria>
    <version>1</version>
</RestrictionRule>
```


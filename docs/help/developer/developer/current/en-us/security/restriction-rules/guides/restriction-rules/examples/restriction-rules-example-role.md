---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7d260ef35112aa0c567b7c4a94db047a43a146c488f14f19c2a57a21bb872ee
title: Allow Users to See Only Records Owned by Same Role
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/restriction-rules/guides/restriction-rules/examples/restriction-rules-example-role.md
canonical_url: https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-example-role.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18877d40a2199198436f83e1c28aa55e499f80c125faad683124e9275ab3ff8b
products:
  - Security
---

# Allow Users to See Only Records Owned by Same Role

This restriction rule allows active users to see only the events owned by users that have the same role. You can use dot notation to traverse object and field relationships in the `recordFilter` field.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions|

## Tooling API

```nolang
{
    "FullName":"restictionruleeventsrole",
    "Metadata": {
        "active":true,
        "description":"Allows active users to see only events owned by users of the same role.",
        "enforcementType":"Restrict",
        "masterLabel":"Events Owned by Same Role",
        "recordFilter": "Owner:User.UserRoleId = $User.UserRoleId",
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
    <description>Allows active users to see only events owned by users of the same role.</description>
    <enforcementType>Restrict</enforcementType>
    <masterLabel>Events Owned by Same Role</masterLabel>
    <recordFilter>Owner:User.UserRoleId = $User.UserRoleId</recordFilter>
    <targetEntity>Event</targetEntity>
    <userCriteria>$User.IsActive = true</userCriteria>
    <version>1</version>
</RestrictionRule>
```


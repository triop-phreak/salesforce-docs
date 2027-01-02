---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 245cebe5f9117d5a20d33a1286eda366136d3477f02a29dbd4d218f84f1fb215
title: Allow Users to See Only Records That They Own
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/restriction-rules/guides/restriction-rules/examples/restriction-rules-example-records-owned.md
canonical_url: https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-example-records-owned.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3ab764fe3afa93ea95bf826c730da64dc7dba722d2e6e85b4b9b0383e846b2f
products:
  - Security
---

# Allow Users to See Only Records That They Own

This restriction rule allows users with the designated profile to see only the tasks that they own.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions|

## Tooling API

```nolang
{
    "FullName":"restriction_rule_tasks_you_own",
    "Metadata": {
        "active":true,
        "description":"Allows users of a specific profile to see only tasks that they own.",
        "enforcementType":"Restrict",
        "masterLabel":"Tasks You Own",
        "recordFilter":"OwnerId = $User.Id",
        "targetEntity":"Task",
        "userCriteria":"$User.ProfileId = '00exxxxxxxxxxxx'",
        "version":1
    }
}
```

## Metadata API

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<RestrictionRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <description>Allows users with a specific profile to see only tasks that they own.</description>
    <enforcementType>Restrict</enforcementType>
    <masterLabel>Tasks You Own</masterLabel>
    <recordFilter>OwnerId = $User.Id</recordFilter>
    <targetEntity>Task</targetEntity>
    <userCriteria>$User.ProfileId = '00exxxxxxxxxxxx'</userCriteria>
    <version>1</version>
</RestrictionRule>
```


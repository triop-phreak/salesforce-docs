---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f80951a667d1e810188928f4e4ac24c5537cb4234920185355b31ddd858af5f
title: Display a Division’s Tasks by Default
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/scoping-rules-dev-guide/guides/scoping-rules/examples/scoping-rules-example-division.md
canonical_url: https://developer.salesforce.com/docs/platform/scoping-rules-dev-guide/guide/scoping-rules-example-division.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8774409208cdbc7c35ee6270a880b5556b5ffdc6b1a40796d213e530debad077
products:
  - Security
---

# Display a Division’s Tasks by Default

This scoping rule displays records associated with a particular division by default for a user.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Performance**,**Unlimited**, and **Developer** editions.|

## Tooling API

```nolang
{
    "FullName":"Task scoping rule on current user’s Division",
    "Metadata": {
         "active":true,
         "description":"View tasks in the current user’s Division.",
         "enforcementType":"Scoping",
         "masterLabel":"SR for Divisions",
         "recordFilter":"Division=$User.Division",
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
    <description>View tasks in the current user’s Division.</description>
    <enforcementType>Scoping</enforcementType>
    <masterLabel>SR for Divisions</masterLabel>
    <recordFilter>Division=$User.Division</recordFilter>
    <targetEntity>Task</targetEntity>
    <userCriteria>$User.ProfileId = '00exxxxxxxxxxxx'</userCriteria>
    <version>1</version>
</RestrictionRule>

```


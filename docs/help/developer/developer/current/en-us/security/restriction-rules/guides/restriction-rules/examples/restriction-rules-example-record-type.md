---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c78313bb95b82ab50713dd1556be6d26dd845622691b982ad7d7d3a80c1e2aa
title: Allow Users to See Only Specified Record Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/restriction-rules/guides/restriction-rules/examples/restriction-rules-example-record-type.md
canonical_url: https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-example-record-type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05fd7c0d7ecacd2af4c118274c8ba8ef684b729c867eea98e6303824a5b34fc1
products:
  - Security
---

# Allow Users to See Only Specified Record Type

This restriction rule allows the designated users to see only contracts that have a specified record type.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions|

## Tooling API

```nolang
{
    "FullName":"Contract restriction rule on RecordType",
    "Metadata": {
        "active":true,
        "description":"View Contracts with RecordType = Internal.",
        "enforcementType":"Restrict",
        "masterLabel":"RR for Internal Contracts",
        "recordFilter":"RecordTypeId = '012xxxxxxxxxxxx'",
        "targetEntity":"Contract",
        "userCriteria":"$User.UserRoleId = '00Exxxxxxxxxxxx'",
        "version":1
    }
}
```

## Metadata API

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<RestrictionRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <description>View Contracts with RecordType = Internal.</description>
    <enforcementType>Restrict</enforcementType>
    <masterLabel>RR for Internal Contracts</masterLabel>
    <recordFilter>RecordTypeId = '012xxxxxxxxxxxx'</recordFilter>
    <targetEntity>Contract</targetEntity>
    <userCriteria>$User.UserRoleId = '00Exxxxxxxxxxxx'</userCriteria>
    <version>1</version>
</RestrictionRule>
```


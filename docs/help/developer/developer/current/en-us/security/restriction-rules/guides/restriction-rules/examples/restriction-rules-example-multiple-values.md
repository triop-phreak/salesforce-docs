---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23bb1a3c9cbae284bda54e51a042dd042c1159c142c6a2b4f88637123fa0aa62
title: Provide User Access With Multiple String or ID Values in Record Criteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/restriction-rules/guides/restriction-rules/examples/restriction-rules-example-multiple-values.md
canonical_url: https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-example-multiple-values.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc830c41912bc1a2a3a60fc0a1f1c1a21d6eb73f07fbe59653b0c705b82f7ec0
products:
  - Security
---

# Provide User Access With Multiple String or ID Values in Record Criteria

This restriction rule allows active users to see records whose Name__c field matches the rule’s record criteria value. The record criteria contains strings separated by a comma. ID values are also supported. Double-quotes specify that the value inside the quotes isn’t considered a delimiter.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions|

This rule uses a custom object called Agent__c with a custom text field called Name__c.

## Tooling API

```nolang
{
    "FullName":"Agent records matching name field",
    "Metadata": {
        "active":true,
        "description":"Show Records Matching Name__c field",
        "enforcementType":"Restrict",
        "masterLabel":"Records Matching Name__c field",
        "recordFilter":"Name__c='Tom, Anita, “Torres, Jia”'",
        "targetEntity":"Agent__c",
        "userCriteria":"$User.IsActive=true", 
        "version":1 
    }
}
```

## Metadata API

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<RestrictionRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <description>Show Records Matching Name__c field</description>
    <enforcementType>Restrict</enforcementType>
    <masterLabel>Records Matching Name__c field</masterLabel>
    <recordFilter>Name__c='Tom, Anita, “Torres, Jia”</recordFilter>
    <targetEntity>Agent__c</targetEntity>
    <userCriteria>$User.IsActive=true</userCriteria>
    <version>1</version>
</RestrictionRule>

```

This restriction rule allows active users to see records owned by two different managers. In this example, the rule’s record criteria contains IDs separated by a comma.

## Tooling API

```nolang
{
    "FullName":"Records Owned By Managers",
    "Metadata": {
        "active":true,
        "description":"Displays records owned by two department managers",
        "enforcementType":"Restrict",
        "masterLabel":"RR for manager records",
        "recordFilter":"Agent__c.Owner:User.ManagerId=001xx000003HNy7, 001xx000003HNut",
        "targetEntity":"Agent__c",
        "userCriteria":"$User.IsActive=true", 
        "version":1 
    }
}
```

## Metadata API

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<RestrictionRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <description>Displays records owned by two department managers</description>
    <enforcementType>Restrict</enforcementType>
    <masterLabel>RR for manager records</masterLabel>
    <recordFilter>Agent__c.Owner:User.ManagerId=001xx000003HNy7, 001xx000003HNut</recordFilter>
    <targetEntity>Agent__c</targetEntity>
    <userCriteria>$User.IsActive=true</userCriteria>
    <version>1</version>
</RestrictionRule>

```


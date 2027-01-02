---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84e171d105625964c06eabf0d7c6384c17ff47c1a72e73df5b57908fdfb6785b
title: Allow Users to See Records Based on a Custom Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/restriction-rules/guides/restriction-rules/examples/restriction-rules-example-custom-field.md
canonical_url: https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-example-custom-field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3616704b2246cff7875d27b5203100735a296dd6e03220cc7b68f5d5475904f3
products:
  - Security
---

# Allow Users to See Records Based on a Custom Field

This restriction rule allows high-volume users to see only the contracts where the user's department matches the contract's department. This rule uses a custom field, `Department__c`, that must have the appropriate value set through Apex, Process Builder, workflows, or flows.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions|

## Tooling API

```nolang
{
    "FullName":"Contract restriction rule for Customer Community",
    "Metadata": {
        "active":true,
        "description":"Show high-volume user by department",
        "enforcementType":"Restrict",
        "masterLabel":"RR for Internal Contracts",
        "recordFilter":"Department__c = $User.Department",
        "targetEntity":"Contract",
        "userCriteria":"$User.UserType = 'CSPLitePortal'",
        "version":1 
    } 
}
```

## Metadata API

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<RestrictionRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <description>Show high-volume user by department</description>
    <enforcementType>Restrict</enforcementType>
    <masterLabel>RR for Internal Contracts</masterLabel>
    <recordFilter>Department__c = $User.Department</recordFilter>
    <targetEntity>Contract</targetEntity>
    <userCriteria>$User.UserType = 'CSPLitePortal'</userCriteria>
    <version>1</version>
</RestrictionRule>
```


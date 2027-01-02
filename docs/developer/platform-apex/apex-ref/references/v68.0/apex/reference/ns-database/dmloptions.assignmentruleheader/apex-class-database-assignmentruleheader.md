---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21f3242605a67ae5da66f9618d8e30f0ef7fdc62e9ce141d03e6c62e27ff1cbb
title: DmlOptions.AssignmentRuleHeader Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-database/dmloptions.assignmentruleheader/apex-class-database-assignmentruleheader.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-database-assignmentruleheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3322fce8fdc9197141d6c94d6f3e9472bb4908f8ce6ea823a0db74374dcea403
products:
  - Salesforce Platform
---

# DmlOptions.AssignmentRuleHeader Class

Enables setting assignment rule options.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Example

The following example uses the `useDefaultRule` option:


```apex
Database.DMLOptions dmo = new Database.DMLOptions();
dmo.assignmentRuleHeader.useDefaultRule= true;

Lead l = new Lead(company='ABC', lastname='Smith');
l.setOptions(dmo);
insert as user l;

```

The following example uses the `assignmentRuleID` option:


```apex
Database.DMLOptions dmo = new Database.DMLOptions();
dmo.assignmentRuleHeader.assignmentRuleId= '01QXXXXXXXXXXXX';

Lead l = new Lead(company='ABC', lastname='Smith');
l.setOptions(dmo);
insert as user l;
```

## DmlOptions.AssignmentRuleHeader Properties

The following are properties for `DmlOptions.AssignmentRuleHeader`.

-   **[assignmentRuleID](#assignmentruleid)**  


    Specifies the ID of a specific assignment rule to run for the case or lead. The assignment rule can be active or inactive.

-   **[useDefaultRule](#usedefaultrule)**  


    If specified as `true` for a case or lead, the system uses the default (active) assignment rule for the case or lead. If specified, do not specify an `assignmentRuleId`.


### assignmentRuleID

Specifies the ID of a specific assignment rule to run for the case or lead. The assignment rule can be active or inactive.

#### Signature

`public Id assignmentRuleID {get; set;}`



#### Property Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

#### Usage

The ID can be retrieved by querying the AssignmentRule sObject. If specified, do not specify `useDefaultRule`.

If the value is not in the correct ID format (15-character or 18-character Salesforce ID), the call fails and an exception is returned.

### useDefaultRule

If specified as `true` for a case or lead, the system uses the default (active) assignment rule for the case or lead. If specified, do not specify an `assignmentRuleId`.

#### Signature

`public Boolean useDefaultRule {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

If there are no assignment rules in the organization, in API version 29.0 and earlier, creating a case or lead with `useDefaultRule` set to `true` results in the case or lead being assigned to the predefined default owner. In API version 30.0 and later, the case or lead is unassigned and doesn't get assigned to the default owner.


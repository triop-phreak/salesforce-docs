---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dea7734798014963c9eb9b2945be25e6727c6119b44edb8fb7d56559cc10e210
title: Allow Users to See an External Object's Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/restriction-rules/guides/restriction-rules/examples/restriction-rules-example-external-object.md
canonical_url: https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-example-external-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5021517f1493618a6501607e64af58bc2596da1540ee549dbf54cd0864ce6f7
products:
  - Security
---

# Allow Users to See an External Object's Records

This restriction rule allows active Salesforce users to see the records of an external object called Purchase Order. The rule uses a field called IsClosed on Purchase Order records in its record criteria.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions|

**note:** Only external objects created using the Salesforce Connect: OData 2.0, OData 4.0, and Cross-Org adapters support restriction rules. Find out more in Restriction Rule Considerations.

## Tooling API

```nolang
{
    "FullName":"purchase_orders_restictionrule",
    "Metadata": {
        "active":true,
        "description":"Allows accounting department users to access open purchase order records from external system.",
        "enforcementType":"Restrict",
        "masterLabel":"OpenPurchaseOrderRecords",
        "recordFilter":"IsClosed__c = ‘false’",
        "targetEntity":"PurchaseOrder__x",
        "userCriteria":"$User.Department = ‘Accounting’",
        "version":1
    }
}
```

## Metadata API

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<RestrictionRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <description>Allows accounting department users to access open purchase order records from external system.</description>
    <enforcementType>Restrict</enforcementType>
    <masterLabel>OpenPurchaseOrderRecords</masterLabel>
    <recordFilter>IsClosed__c = ‘false’</recordFilter>
    <targetEntity>PurchaseOrder__x</targetEntity>
    <userCriteria>$User.Department = ‘Accounting’</userCriteria>
    <version>1</version>
</RestrictionRule>
```

**See Also**  


-   [*Salesforce Help*: Restriction Rule Considerations](https://help.salesforce.com/s/articleView?id=platform.security_restriction_rule_considerations.htm&type=5)
-   [*Salesforce Help*: Define External Objects](https://help.salesforce.com/s/articleView?id=platform.external_object_define.htm&type=5)


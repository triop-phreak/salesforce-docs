---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1ee59f058246ce165ca69113d07767a2d098bb1a085c4113c812dfbc40c84c1
title: Example Scenarios
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/restriction-rules/guides/restriction-rules/examples/restriction-rules-examples.md
canonical_url: https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3e5197fe78464d04e2719d5319ab28aa9aab06bca1f3802455a0f499f891202
products:
  - Security
---

# Example Scenarios

Refer to these sample restriction rules that fulfill different access requirements. To review how these example scenarios are built in Salesforce, see Restriction Rule Example Scenarios in Salesforce Help.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions|

-   **[Allow Users to See Only Specified Record Type](https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-example-record-type.md)**  


    This restriction rule allows the designated users to see only contracts that have a specified record type.

-   **[Allow Users to See Only Records That They Own](https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-example-records-owned.md)**  


    This restriction rule allows users with the designated profile to see only the tasks that they own.

-   **[Allow Users to See Only Records Owned by Same Role](https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-example-role.md)**  


    This restriction rule allows active users to see only the events owned by users that have the same role. You can use dot notation to traverse object and field relationships in the `recordFilter` field.

-   **[Allow Users to See Only Records Owned by Same Profile](https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-example-profile.md)**  


    This restriction rule allows active users to see only the events owned by users that have the same profile. You can use dot notation to traverse object and field relationships in the `recordFilter` field.

-   **[Allow Users to See Records Based on a Custom Field](https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-example-custom-field.md)**  


    This restriction rule allows high-volume users to see only the contracts where the user's department matches the contract's department. This rule uses a custom field, `Department__c`, that must have the appropriate value set through Apex, Process Builder, workflows, or flows.

-   **[Allow Users to See an External Object's Records](https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-example-external-object.md)**  


    This restriction rule allows active Salesforce users to see the records of an external object called Purchase Order. The rule uses a field called IsClosed on Purchase Order records in its record criteria.

-   **[Provide User Access With Multiple String or ID Values in Record Criteria](https://developer.salesforce.com/docs/platform/restriction-rules/guide/restriction-rules-example-multiple-values.md)**  


    This restriction rule allows active users to see records whose Name__c field matches the rule’s record criteria value. The record criteria contains strings separated by a comma. ID values are also supported. Double-quotes specify that the value inside the quotes isn’t considered a delimiter.


**See Also**  


-   [*Salesforce Help*: Restriction Rule Example Scenarios](https://help.salesforce.com/s/articleView?id=platform.security_restriction_rule_examples.htm&type=5)


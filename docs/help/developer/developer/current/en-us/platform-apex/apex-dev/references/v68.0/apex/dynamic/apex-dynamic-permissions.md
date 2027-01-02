---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4358fea6b27bc7bc7ed067c10f0cc97698a3f6b7399900a2e76310338d31b805
title: Understanding Describe Information Permissions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/dynamic/apex-dynamic-permissions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-permissions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 012df2984b04bc33fdfa3e9fd411669173479a44f2d23f52da9d2b6d35721652
products:
  - Salesforce Platform
---

# Understanding Describe Information Permissions

Apex classes run in user mode by default, which means that user permissions on objects and field-level security are respected. A user cannot run code that tries to access fields or objects that are hidden from the user.

User permissions also matter when you execute describe calls in an anonymous block.. As a result, not all sObjects and fields can be looked up if access is restricted for the running user. For example, if you describe account fields in an anonymous block and you don’t have access to all fields, not all fields are returned.

**See Also**

- [Anonymous Blocks](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-anonymous-block.md)
- [Managed Package Types](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-dev.md)

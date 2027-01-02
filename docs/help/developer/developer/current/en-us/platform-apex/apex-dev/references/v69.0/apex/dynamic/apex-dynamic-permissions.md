---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c2dfb0165d728dd559c42483105825f6c7a85f18df67c4dc470e2f92ea2d40f
title: Understanding Describe Information Permissions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/dynamic/apex-dynamic-permissions.md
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

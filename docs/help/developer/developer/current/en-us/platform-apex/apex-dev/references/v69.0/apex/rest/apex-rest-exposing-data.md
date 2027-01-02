---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fd7e3dbd52293c020d17b4f18520be2935ca0a42cfc917a1017c234d3337ea7
title: Exposing Data with Apex REST Web Service Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/rest/apex-rest-exposing-data.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-rest-exposing-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f172947323d30689ba6da72da78efe71d5154d1806ffa57515db2b89e3db07c
products:
  - Salesforce Platform
---

# Exposing Data with Apex REST Web Service Methods

Custom Apex REST web service methods run in user mode by default. In user mode, the current user’s object permissions, field-level security, and sharing rules are enforced.

To bypass object or field-level security while using SOQL SELECT statements in Apex, you must use the [`WITH SYSTEM_MODE`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-enforce-usermode.md) clause.

You can also use the appropriate object or field describe result methods to check the current user’s access level on the objects and fields that the Apex REST API method is accessing. See [DescribeSObjectResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_sobject_describe.htm) and [DescribeFieldResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_fields_describe.htm).

Sharing rules, record-level access are also enforced by default. To bypass sharing rules for Apex REST API methods, you must explicitly declare the class that contains these methods with the `without sharing` keyword. See [Using the `with sharing` or `without sharing` Keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-keywords-sharing.md).

## Versioned Behavior Changes

In API version 67.0 and later, Apex runs in user context by default, which means that the current user’s object permissions and field-level security (FLS) are enforced during code execution. In API version 66.0 and earlier, system mode is the default, which means that the current user’s object permissions and FLS settings are ignored.

In API version 67.0 and later, classes without an explicit sharing declaration run in `with sharing` mode. In API version 66.0 and earlier, the default sharing mode of classes without an explicit sharing declaration is `without sharing`.

**See Also**

- [Apex Security and Sharing Model](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-security-sharing-chapter.md)

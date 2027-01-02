---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a243110c68f1d16fa5258d379c5a1ad3ac74ecee766f477df144ad1769c92e7
title: Trigger Exceptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/invokingapex/apex-triggers-exceptions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-exceptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e20f52f61a49d65e24ebeb5b6537cb430c3a110f129871cc8b9ba438110d0dc5
products:
  - Salesforce Platform
---

# Trigger Exceptions

Triggers can be used to prevent DML operations from occurring by calling the `addError()` method on a record or field. When used on `Trigger.new` records in `insert` and `update` triggers, and on `Trigger.old` records in `delete` triggers, the custom error message is displayed in the application interface and logged.

**note:** Users experience less of a delay in response time if errors are added to `before` triggers.

A subset of the records being processed can be marked with the `addError()` method:

- If the trigger was spawned by a DML statement in Apex, any one error results in the entire operation rolling back. However, the runtime engine still processes every record in the operation to compile a comprehensive list of errors.
- If the trigger was spawned by a bulk DML call in the Lightning Platform API, the runtime engine sets aside the bad records and attempts to do a partial save of the records that did not generate errors. See [Bulk DML Exception Handling](https://developer.salesforce.com/docs/platform/apex-dev/references/reference/dml/apex-dml-bulk-exceptions.md).

If a trigger ever throws an unhandled exception, all records are marked with an error and no further processing takes place.

**See Also**

- [_Apex Reference Guide_: SObject.addError()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_sobject.htm)

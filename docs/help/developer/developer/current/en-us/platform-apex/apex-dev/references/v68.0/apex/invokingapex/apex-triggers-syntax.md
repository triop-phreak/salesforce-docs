---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d0019ffc9143e32596f778ac0cd3ef95f2c631c10e653195906e06bb37b1935
title: Trigger Syntax
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/invokingapex/apex-triggers-syntax.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-syntax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2b80506762fbc589471ce14fc5feaa06afd34ae2bcfd06c7a1634e4d4a18a73
products:
  - Salesforce Platform
---

# Trigger Syntax

To define a trigger, use the following syntax, where _TriggerName_, _ObjectName_, _trigger_events_, and _code_block_ are placeholder values:



```apex
trigger TriggerName on ObjectName (trigger_events) {
                     code_block
                     }
```

The _trigger_events_ placeholder can be a comma-separated list of one or more of the following events:

For example, the following code defines a trigger for the `before insert` and `before update` events on the Account object:



```apex
trigger myAccountTrigger on Account (before insert, before update) {
    // Your code here
}
```

The code block of a trigger cannot contain the `static` keyword. Triggers can only contain keywords applicable to an inner class. In addition, you do not have to manually commit any database changes made by a trigger. If your Apex trigger completes successfully, any database changes are automatically committed. If your Apex trigger does not complete successfully, any changes made to the database are rolled back.

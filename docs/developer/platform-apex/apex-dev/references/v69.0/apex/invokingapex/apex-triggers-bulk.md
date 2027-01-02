---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d20cb169436c67da5b554e2986423fffb93a3ae6c83a80cb264b625a39473be6
title: Bulk Triggers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/invokingapex/apex-triggers-bulk.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-bulk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bc1469d5ded23346d3dfffd32384fb8a0e7c9f36092aee5e679e7dc9a7cc760
products:
  - Salesforce Platform
---

# Bulk Triggers

All triggers are _bulk triggers_ by default, and can process multiple records at a time. You should always plan on processing more than one record at a time.

**note:** An Event object that is defined as recurring is not processed in bulk for `insert`, `delete`, or `update` triggers.

Bulk triggers can handle both single record updates and bulk operations like:

- Data import
- Lightning Platform Bulk API calls
- Mass actions, such as record owner changes and deletes
- Recursive Apex methods and triggers that invoke bulk DML statements

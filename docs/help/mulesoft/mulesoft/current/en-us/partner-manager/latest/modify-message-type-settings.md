---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c02780e15b5f31942547bc87f82709bd94e63ffbd193374e051da4824e4f36be
title: Modifying Message Types
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/modify-message-type-settings.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/modify-message-type-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0b5c347401321ab7c35df9abbfd5ac187eb570ce5f4a3aeae79cf99e809b66a8
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Modifying Message Types

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can modify a message type’s settings, but what you can modify depends on the message type’s
usage and protocol:

1.  In the sidebar, select the **<host-name>** page.

2.  Locate the message type you want to modify.

3.  Change any of the following settings in the **Edit message type** window:

    <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Message Type</th><th>Format</th><th>What You Can Modify</th></tr></thead><tbody><tr><td rowspan="2"><p>Receive from Partners</p></td><td><p>EDIFACT or X12</p></td><td><div><div><ul><li><p>Select a different schema file, if the <strong>Schema</strong> field is set to <strong>Customize</strong>.</p></li><li><p>Select a different reference map file to map the reference identifiers, business key, and custom attributes.</p></li><li><p>Add new custom message attributes.</p></li></ul></div></div></td></tr><tr><td><p>JSON or XML</p></td><td><div><div><ul><li><p>Select a different schema file.</p></li><li><p>Select a different reference map file to map the reference identifiers, business key, and custom attributes.</p></li></ul></div></div></td></tr><tr><td><p>Send to Partners</p></td><td><p>Any</p></td><td><p>Select a different schema file, if the <strong>Schema</strong> field is set to <strong>Customize</strong>.</p></td></tr><tr><td rowspan="2"><p>Source at Host</p></td><td><p>EDIFACT or X12</p></td><td><div><div><ul><li><p>Select a different schema file, if the <strong>Schema</strong> field is set to <strong>Customize</strong>.</p></li><li><p>Select a different reference map file to map the reference identifiers, business key, and custom attributes.</p></li><li><p>Add new custom message attributes.</p></li></ul></div></div></td></tr><tr><td><p>JSON or XML</p></td><td><div><div><ul><li><p>Select a different schema file.</p></li><li><p>Select a different reference map file to map the reference identifiers, business key, and custom attributes.</p></li></ul></div></div></td></tr><tr><td><p>Target at Host</p></td><td><p>Any</p></td><td><p>Select a different schema file, if the <strong>Schema</strong> field is set to <strong>Customize</strong>.</p></td></tr></tbody></table>

4.  To dissociate an associated custom message attribute from a Receive from Partners or Source at
    Host message type, remove it from the associated reference map.

## See Also

- [Creating Message Types](https://docs.mulesoft.com/partner-manager/latest/partner-manager-create-message-type)

- [Creating Reference Maps for Message Types](https://docs.mulesoft.com/partner-manager/latest/create-reference-map)

- [Deleting Message Types](https://docs.mulesoft.com/partner-manager/latest/delete-message-types)

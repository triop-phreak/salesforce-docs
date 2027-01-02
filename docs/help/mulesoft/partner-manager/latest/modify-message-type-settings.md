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

- [Creating Message Types](partner-manager-create-message-type)

- [Creating Reference Maps for Message Types](create-reference-map)

- [Deleting Message Types](delete-message-types)

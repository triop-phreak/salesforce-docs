---
product: Release Notes
version: master
---

# Informatica Business 360 Connector Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Informatica Business 360 (Informatica B360 Connector) enables you to connect
to the Informatica Business 360 (MDM) REST API. Informatica B360 Connector enables Mule applications
to perform master data management operations including entity CRUD, search and fuzzy matching, and
metadata discovery.

Guide: [Informatica Business 360 Connector User Guide](../../informatica-b360-connector/latest/)

## 1.0.1

**June 24, 2026**

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.0 and later</p></td></tr><tr><td><p>Java</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The connector now works correctly for Informatica IICS tenants on the <code>dmp-</code> pod family, for example, <code>usw1.dmp-us.informaticacloud.com</code>. <code>Connection refused</code>, <code>Unrecognized SSL message</code>, and <code>UnknownHostException</code> errors no longer occur when performing any MDM operation on <code>dmp-</code> pods.</p></div></div></td><td><div><div><p>W-22943277</p></div></div></td></tr></tbody></table>

## 1.0.0

**April 19, 2026**

### What’s New

This is a new connector.

For more information, see the
[Informatica Business 360 Connector User Guide](../../informatica-b360-connector/latest/).

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.6.0 and later</p></td></tr><tr><td><p>Java</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## See Also

- [Informatica Business 360 Connector User Guide](../../informatica-b360-connector/latest/)

- [Informatica Business 360 Connector Reference](../../informatica-b360-connector/latest/informatica-b360-connector-reference)

- [Salesforce Help](https://help.salesforce.com/s/)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)

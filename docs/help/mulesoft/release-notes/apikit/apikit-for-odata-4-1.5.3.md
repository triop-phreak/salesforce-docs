---
product: Release Notes
version: master
---

# Release Notes for APIkit for OData v4 1.5.3

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## November 7, 2025

### Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 or later</p></td></tr><tr><td><p>Studio</p></td><td><p>7.9.0 or later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Correlation IDs are now correctly propagated to internal child requests generated during OData <code>$expand</code> operations.</p></div></div></td><td><div><div><p>W-17379510</p></div></div></td></tr><tr><td><div><div><p>Custom errors from a Raise Error component in secondary OData flows are now correctly propagated.</p></div></div></td><td><div><div><p>W-17803691</p></div></div></td></tr><tr><td><div><div><p><code>NullPointerException</code> errors no longer occur during OData XML serialization because the rel property is now correctly set for single and multi-level <code>$expand</code> operations.</p></div></div></td><td><div><div><p>W-18592694</p></div></div></td></tr><tr><td><div><div><p>The <code>mule-sdk-api</code> project POM file now includes the missing license information, resolving issues identified by security scanning tools like Sonatype NexusIQ.</p></div></div></td><td><div><div><p>W-18253269</p></div></div></td></tr></tbody></table>

## See Also

- [APIkit for OData V4](../../apikit/latest/apikit-4-for-odatav4)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)

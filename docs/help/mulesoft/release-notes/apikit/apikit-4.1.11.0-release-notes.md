---
product: Release Notes
version: master
---

# APIkit for Mule 4 1.11.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## August 12, 2024

## What’s New

- APIkit for REST now allows headers of type `array` to be accessed using small-case text style for
  header names to match the behavior of other header types.

- Request URI for REST now requires non-empty path parameters to ensure the necessary data is
  included in the API call.

- The APIkit router can now process payloads that have accented characters.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.1.5 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.2 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr></tbody></table>

## Dependency

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Anypoint API Console</p></td><td><p>6.6.61</p></td></tr><tr><td><p>AMF</p></td><td><p><a href="https://github.com/aml-org/amf/releases/tag/5.4.9">5.4.9</a></p></td></tr></tbody></table>

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>APIkit for REST improves its handling of empty path variables to correctly distinguish request URIs with a trailing slash.</p></td><td><p>W-14747249</p></td></tr><tr><td><p>The APIkit router no longer freezes if processing an API specification that has regex patterns and payloads with accented characters.</p></td><td><p>W-16189110</p></td></tr><tr><td><p>APIkit for REST omits patterns in a RAML specification with no corresponding action when matching request URIs.</p></td><td><p>W-16306395</p></td></tr><tr><td><p>Http request headers of the type <code>array</code> now correctly follow the lower-case naming convention.</p></td><td><p>W-16328046</p></td></tr><tr><td><p>APIkit for REST now correctly accepts requests with any mediaType if the RAML spec of the request defines a wildcard mediaType.</p></td><td><p>W-16366365</p></td></tr></tbody></table>

## See Also

- [APIkit for REST](../../apikit/latest/apikit-4-for-rest)

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

- [Known Issues](https://help.salesforce.com/s/issues)

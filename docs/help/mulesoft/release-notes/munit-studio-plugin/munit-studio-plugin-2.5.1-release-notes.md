---
product: Release Notes
version: master
---

# MUnit Studio Plugin 2.5.1 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**June 1, 2020**

This releases focuses on bug fixes.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>Mule 4.3.0 or higher.</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>Anypoint Studio 7.5.0 or higher.</p></td></tr></tbody></table>

## Known Issues

- Modifying an existing Mock processor in your canvas might duplicate the XML code of that
  processor.

## Fixed Issues

- Added support for custom VM arguments for the test recorder.

- Removed options to record tests for flows inside the `src/test/munit` directory.

- Removed unnecessary `api/` value from the `raml` attribute in APIkit.

- Console logs are no longer deleted after you cancel a test record, or after the test recorder
  finishes recording your flow.

- Fixed issue that prevented Studio from using the same parameterization configuration, if a
  previous configuration already existed for a project.

## Support

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)

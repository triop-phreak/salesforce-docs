---
product: Release Notes
version: master
---

# MUnit Studio Plugin 2.5.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**April 30, 2020**

This release inclues the GA version of the MUnit test recoder feature on Studio

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>Mule 4.3.0 or higher</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>Anypoint Studio 7.5.0</p></td></tr></tbody></table>

## Features and Functionality

- GA feature of MUnit test recorder.  
  The test recorder enables you to record a processing flow and then configure a unit test based on
  the captured event. See [Test Recorder in Studio](../../munit/latest/test-recorder) for more
  information.

## Known Issues

- The test recorder does not support custom VM arguments.

- Modifying an existing Mock processor in your canvas might duplicate the XML code of that
  processor.

## Fixed Issues

- Improved error logs for when the test recorder fails.

- You can now define your Maven repository when pre-packaging an app.

## Support

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)

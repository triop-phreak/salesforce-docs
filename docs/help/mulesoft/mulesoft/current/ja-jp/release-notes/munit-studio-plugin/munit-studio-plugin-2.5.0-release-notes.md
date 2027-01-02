---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 89de3b54c63061beae019fe3b5a54e2f85bc30607db04496d649cef3a1b06878
title: MUnit Studio Plugin 2.5.0 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/munit-studio-plugin/munit-studio-plugin-2.5.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/munit-studio-plugin/munit-studio-plugin-2.5.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 28839aab65f02504ddb137c2aafb7158c9deb20ad6d784643dc8740b616340bc
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# MUnit Studio Plugin 2.5.0 Release Notes

**April 30, 2020**

This release inclues the GA version of the MUnit test recoder feature on Studio

## [](#compatibility)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Software</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule 4.3.0 or higher</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio 7.5.0</p></td>
</tr>
</tbody>
</table>

## [](#features-and-functionality)Features and Functionality

- GA feature of MUnit test recorder.  
    The test recorder enables you to record a processing flow and then configure a unit test based on the captured event. See [Test Recorder in Studio](https://docs.mulesoft.com/munit/latest/test-recorder) for more information.

## [](#known-issues)Known Issues

- The test recorder does not support custom VM arguments.
- Modifying an existing Mock processor in your canvas might duplicate the XML code of that processor.

## [](#fixed-issues)Fixed Issues

- Improved error logs for when the test recorder fails.
- You can now define your Maven repository when pre-packaging an app.

## [](#support)Support

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)
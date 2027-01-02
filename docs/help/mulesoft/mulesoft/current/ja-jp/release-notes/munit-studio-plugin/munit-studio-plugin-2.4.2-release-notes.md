---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 631b5c3775b46a64327ef7604aa36f2a1c6d3ea988baed49ad9a3974c1af9188
title: MUnit Studio Plugin 2.4.2 Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/munit-studio-plugin/munit-studio-plugin-2.4.2-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/munit-studio-plugin/munit-studio-plugin-2.4.2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 552c45ca429a7533f019d64f462bc202b119b355e4d7f3e6941c29770d5fbfd1
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# MUnit Studio Plugin 2.4.2 Release Notes

**April 14, 2020**

This release contains the beta version of the MUnit test recorder and fixes bugs.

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
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule 4.1.1 or higher</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Studio 7.4.2</p></td>
</tr>
</tbody>
</table>

## [](#features-and-functionality)Features and Functionality

- Beta feature of MUnit test recorder.  
    The test recorder enables you to record a processing flow and then configure a unit test based on the captured event. See [Test Recorder in Studio](https://docs.mulesoft.com/munit/latest/test-recorder) for more information.

## [](#known-issues)Known Issues

- The test recorder does not support custom VM arguments.

## [](#bug-fixes)Bug Fixes

- Changed `Attribute` to `Attributes` in the custom editors.
- Fixed issue where `RunConfiguration` did not propagate the security settings path.
- Fixed issue where the test recorder did not allow you to select or configure routers or scopes.
- Fixed issue where the test recorder did not use a set event and assert output by default.
- Fixed issue where a `doc:id` element was not added to the Spy, Mock, and Verify processors.
- The test recorder now selects all elements for the set event by default.
- Fixed issue where the test recorder prevented you from testing error handlers inside a flow.
- Fixed issue where the test recorder did not select all trees when there were multiple interceptions.
- Fixed issue where the test recorder did not allow you to define an action on a Parallel For-Each processor.
- Fixed issue on the test recorder where a warning on a Spy processor with multiple events cut off the Action Selector view.
- Fixed issue on the test recorder where the key of an entry inside a map with an empty map as a value was not shown as bold.
- The Run Configuration view now uses the project’s name instead of the POM file name.
- Fixed issue where MUnit always included the REST Connector `module-*.xml` for coverage rate report.

## [](#enhancements)Enhancements

- The test recorder now creates a single Run Configuration option for each type of run.
- Amplitude now displays the `payload` property.
- The test recorder’s tree view no longer requires you to double-click the elements to expand them.
- The `was called` key for the Verify processor option now shows a default value based on the intercepted events.
- The test recorder now shows the saved configuration of a selected processor.
- The test recorder now saves your configuration changes automatically every time you change views in the tree selector.
- You can no longer define mocks on the `ee-transform` and `logger` processors.
- The defined behaviors in the test recorder are now based on type of processor being configured.
- The test recorder now validates the actions defined while recording and shows a summary before creating the test.

## [](#story)Story

There are no stories for this release.

## [](#support)Support

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 13db907a025b970ef6c5f3ddd5435aab18d6b23e64a24e593eb1c0a81d667f9a
title: RPA Builder 6.7.16 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/rpa-builder/rpa-builder-6.7.16-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/rpa-builder/rpa-builder-6.7.16-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 962a2eb40cc2dc03b60bb2b0f9a784f8624ebccbca23850a33ae0c37db48270f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# RPA Builder 6.7.16 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

RPA Builder is the on-premises application that enables you to build automations by specifying the
action steps of the process.

To take advantage of all new features, improvements, and bug fixes, ensure that you are using the
latest version of each RPA application.

## March 6, 2026

## What’s New

- You can now enable detailed debug logging in the trace log during execution without manually
  editing the configuration.

  To enable this feature, go to **Settings Action Steps** → **Error Handling Settings**.

- The Tomcat dependency is upgraded to version 9.0.115 to address reported security vulnerabilities.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application</th><th>Version</th></tr></thead><tbody><tr><td><p>RPA Recorder</p></td><td><p>6.6.0 and later</p></td></tr><tr><td><p>RPA Bot</p></td><td><p>1.0.0 and later</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>RPA Builder no longer experiences memory problems from unused WorkflowRunProtocol functionality during long workflow runs (over six hours).</p></div></div></td><td><div><div><p>W-21258536</p></div></div></td></tr><tr><td><div><div><p>The page load strategy in the Chrome Web Session is now set correctly.</p></div></div></td><td><div><div><p>W-21357835</p></div></div></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

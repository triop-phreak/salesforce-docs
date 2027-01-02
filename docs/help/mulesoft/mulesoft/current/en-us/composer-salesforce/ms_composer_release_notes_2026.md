---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 63d4c9e533d3a720b92769969caa829cb150c8887b2de3295ad5aa1dc610c653
title: Release Notes for MuleSoft Composer for Salesforce - 2026
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/composer-salesforce/ms_composer_release_notes_2026.md
canonical_url: https://docs.mulesoft.com/composer-salesforce/ms_composer_release_notes_2026
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bd7511a48e5d6343cb2a005ec8ebbc7fa038dbcbbff9645c9d2af53bfc914e4b
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
---
product: Composer for Salesforce
---

# Release Notes for MuleSoft Composer for Salesforce - 2026

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use MuleSoft Composer for Salesforce to build connected experiences faster. You don’t need to wait
for development resources to unlock data, integrate apps, and automate business processes that
create real customer value.

New versions are automatically available once they are released; you don’t need to perform any tasks
to move to the new version.

See
[Known Issues and Limitations for MuleSoft Composer for Salesforce](https://docs.mulesoft.com/composer-salesforce/ms_composer_release_notes_ki)
for a list of known issues and limitations by date.

## October 22, 2026

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>ServiceNow Connector now returns an <code>INVALID_WSDL</code> error instead of parsing WSDL documents that contain any of the following:</p></div><div><ul><li><p>A DOCTYPE declaration</p></li><li><p>An XInclude element</p></li><li><p>An absolute import, include, or redefine reference in a WSDL or XML schema</p></li></ul></div><div><p>Relative WSDL and schema imports continue to work.</p></div></div></td><td><div><div><p>W-24541378</p></div></div></td></tr></tbody></table>

## May 28, 2026

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>To prevent excessive errors from abandoned processes and reduce the risk of service incidents, MuleSoft Composer automatically deactivates flows that experience continuous failures and alerts affected users. Deactivation occurs only when a flow meets both of these conditions:</p></div><div><ul><li><p>100 or more consecutive errors</p></li><li><p>10 or more days of continuous failure</p></li></ul></div><div><p>You can reactivate a deactivated flow at any time.</p></div></div></td><td><p>W-22571502</p></td></tr></tbody></table>

## March 19, 2026

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Jira Connector now correctly updates the watermark for the triggers, and captures all subsequent new and updated issues.</p></td><td><p>W-20186115</p></td></tr><tr><td><p>In Jira Connector, all triggers now correctly update the watermark when multiple records share the same minute-level timestamp. The connector now uses cursor-based pagination to retrieve all records for a specific watermark before updating the watermark value. This prevents duplicate record retrieval and resolves issues where flows enter an indefinite waiting state.</p></td><td><p>W-21090825</p></td></tr></tbody></table>

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca044587d294423dccef990bf20d80d1138c12825df3f7f1258163deeca6c794
title: Work with Developers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_basics_work_with_developers.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_basics_work_with_developers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e06475ec7d93eb0c8c3fde3270604d37b1e004f5d87f1a2bb952d3f1c6a8d226
description: Salesforce admins and developers work on the same org but make changes in different ways. Lifecycle Center provides a shared space for both roles without changing how either works.
products:
  - Salesforce Platform
release: "264"
---
# Work with Developers

Salesforce admins and developers work on the same org but make changes in different ways. Lifecycle Center provides a shared space for both roles without changing how either works.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Government Cloud Plus</strong> as interoperable. Turning on DevOps Center (Managed Package) in Government Cloud Plus orgs can send data outside the authorization boundary. Contact your Salesforce account executive for more details. Lifecycle Center is not available in <strong>Government Cloud Plus</strong>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

Admins make declarative changes, such as changes to page layouts, flows, fields, validation rules, using Salesforce UI. Developers make programmatic changes, including Apex classes, Lightning Web Components, and custom changes, using Agentforce or CLI tools. DX Inspector and Lifecycle Center track both types of changes as work items and move them through the same pipeline to production.

## Developer Changes in Lifecycle Center

Developers who use CLI tools, Agentforce Vibes, or work directly in their source control repository don’t need to change how they work. Lifecycle Center automatically detects these external changes and reflects them in the pipeline through VCS sync and background sync. You don’t need to act when a developer works outside of Lifecycle Center.

## Conflicts

The most common source of conflicts between admins and developers is modifying the same metadata components at the same time. When this conflict happens, Lifecycle Center detects the conflict and proposes a solution using Lifecycle Center Model Context Protocol (MCP) tools before it reaches production.

You can avoid most conflicts by notifying your team before you start working on a work item or a component that others might also be modifying. A quick check at the start of the development activity helps solve merge conflicts issues.

## Sync Your Pipeline

Use the pipeline as your team’s shared view. Before you promote changes, check which other work items are in the same stage and who owns them. If any of the work items update the shared components, discuss with your team and avoid merge conflicts later.

#### See Also

- [External Change Requests and Merges](https://help.salesforce.com/s/articleView?id=platform.devops_center_external_merges.htm&release=264.0.0&type=5 "You can create a change request and merge your changes directly in the source control system, which is the first half of the promotion process. You can complete the promotion by deploying all externally merged changes to the pipeline stage’s associated environment within DevOps Center or by using Salesforce CLI.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed863f9a7598d18f1aa980d7a322c356ff5709add12f9401738094dab9d893cf
title: Source Control Terms in Lifecycle Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_basics_source_control_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_basics_source_control_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f734e8a346f8a37254438f920fb8db21de043764175486a94e9d8a271188a1db
description: Understanding these terms helps you work more effectively and respond quickly to issues.
products:
  - Salesforce Platform
release: "264"
---
# Source Control Terms in Lifecycle Center

Understanding these terms helps you work more effectively and respond quickly to issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Government Cloud Plus</strong> as interoperable. Turning on DevOps Center (Managed Package) in Government Cloud Plus orgs can send data outside the authorization boundary. Contact your Salesforce account executive for more details. Lifecycle Center is not available in <strong>Government Cloud Plus</strong>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

Branch

A dedicated space in the repository for a specific set of changes. Lifecycle Center automatically creates a branch for each work item and pipeline.

Branch out of sync

Indicates that your work item branch no longer reflects the latest changes in its pipeline stage. Run a back sync to bring your development environment up to date.

Change request (pull request)

A request to merge changes from one branch into another, after a review or approval.

Commit

A snapshot of a change at a specific point in time. When you pull changes into a work item, DX Inspector commits them to the feature branch, and reflects the changes in Lifecycle Center.

Create review

A Lifecycle Center action that starts a review of your changes before promotion. Lifecycle Center creates a change request in the source control provider in the background.

Feature branch

The branch created for an individual work item. It holds the work item changes until you promote it to the next pipeline stage.

Main branch

The default repository branch that represents the current, approved state of your changes.

Merge

The process of combining the changes from one branch into another. Lifecycle Center performs a merge automatically when you promote a work item to the next pipeline stage.

Merge conflict

Occurs when two work items modify the same metadata component and the changes can’t be automatically reconciled. Lifecycle Center detects and shows these conflicts in the pipeline. You resolve merge conflicts using Agentforce, in the source control, or by combining work items.

Pull changes

A Lifecycle Center action that retrieves tracked changes from your development environment and saves them to the work item’s feature branch.

Rebase error

Occurs when the work item changes can’t be applied cleanly to a branch. This happens due to a dependency on other work items that you haven’t promoted yet. Lifecycle Center identifies dependent work items and provides options to combine them.

Repository

The storage location for your team’s changes and their history. Lifecycle Center automatically creates and manages your repository when you set up a project. You can also link your existing repository to a Lifecycle Center project.
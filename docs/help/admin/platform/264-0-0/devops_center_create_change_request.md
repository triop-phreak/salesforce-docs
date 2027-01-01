---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 160e1d718b8b98f64f429a91283838d32c9e219f73be4b84dcd294e1240ea820
title: Create a Change Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_create_change_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_create_change_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7acf437379f6a02f19ae47cd63c15707bb8a868344dd8375ef3894c9c99d0a1
description: Start a peer review of your work item by creating a change request directly from DX Inspector.
products:
  - Salesforce Platform
release: "264"
---
# Create a Change Request

Start a peer review of your work item by creating a change request directly from DX Inspector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27292e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27292e78 ">To create a change request:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27292e78 ">Customize Application in your development org</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27292e78 ">To create a change request:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27292e78 ">Lifecycle Center User in Lifecycle Center Hub org</td>

          </tr>
        </tbody>
      </table>

Before you start the review process, make sure:

- Your work item is in the In Progress status.
- Commit all changes associated with the work item.

When you're ready to share your changes with project collaborators, use the **Create Review** button on DX Inspector to start a review. Creating a review opens a change request (also called a pull request) in your source control system and moves the work item to the In Review status.

A pull request is a proposal to merge your committed changes with the main codebase. Your team members can review, discuss, and approve the updates before they’re merged.

1. From DX Inspector, click **Create Review**.
    
    DX Inspector opens a pull request for the changes in your work item branch and updates the work item status to In Review.
2. Click **Review Created** to open the pull request in your repository.
    
    You’re redirected to your source control repository.

You or your team members can review and approve the changes in the source control repository.

When you create a review, Lifecycle Center Testing automatically runs the test suites assigned to the Development stage — catching issues early before your work item moves forward. See [Shift-Left Testing for Review Events](https://help.salesforce.com/s/articleView?id=platform.devops_center_testing_shift_left_review_events.htm&release=264.0.0&type=5 "Lifecycle Center Testing automatically runs assigned test suites when a developer creates a review in DX Inspector, catching issues early before changes advance through the pipeline.").
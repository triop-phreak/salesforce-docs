---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 205d361932a196f9040166e05a634ac84a0f44b61daf06b1f276d89d2e206d10
title: Create a Change Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/create_change_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.create_change_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48809b76e2c422d5e5545054164ac6aa3cf1860547ff76dc9d50837da12460bc
description: After you commit changes to an In Progress work item and are ready to share them with team members, start a review from the development environment using DX Inspector. Creating a review moves the work item to In Review status and opens a change request (also called a pull request).
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create a Change Request

After you commit changes to an In Progress work item and are ready to share them with team members, start a review from the development environment using DX Inspector. Creating a review moves the work item to In Review status and opens a change request (also called a pull request).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d207628e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d207628e78 ">To create a change request:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d207628e78 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d207628e78 ">To create a change request: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d207628e78 ">DevOps Center User in DevOps Center Hub org </td>

          </tr>
        </tbody>
      </table>

A change request is a proposal to merge your changes into the pipeline. When you initiate a review, your team can discuss and approve the changes in the source control repository.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Commit the changes in your development environment before the Create Review button becomes available.

1. From DX Inspector in your development org, click **Create Review**.
    
    ![Create Review button on DX Inspector.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/dx_create_review.png)
    
    DX Inspector opens a change request in your source control repository and updates the work item status to In Review.
2. Click **Review Created** to view the request in your repository.
    
    You’re redirected to the source control repository where team members can review, comment on, and approve the changes.

#### See Also

- [_Salesforce Help_: Manage and Release Changes Easily and Collaboratively with DevOps Center](https://help.salesforce.com/s/articleView?id=platform.next_generation_devops_center.htm&language=en_US)
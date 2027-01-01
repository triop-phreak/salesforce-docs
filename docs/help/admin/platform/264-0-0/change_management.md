---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b255c0b356fade1498f9a4f27eb10d4424fa7e968f738958f46d8b8013cbed43
title: Change Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/change_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.change_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a143bba725613f98d45c0fdda6e66f63b1a11c89096ba33fc7e719ed69419440
description: The Change Management tab offers a unified view of all the modifications across your current org. From this tab, you can view, manage, and commit metadata and data changes to your source control repository. You can also move metadata and data together for direct deployment to a target org.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Change Management

The Change Management tab offers a unified view of all the modifications across your current org. From this tab, you can view, manage, and commit metadata and data changes to your source control repository. You can also move metadata and data together for direct deployment to a target org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Access the Change Management tab by clicking the ![DX Inspector Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/appdev_icon.png) icon in the DX Inspector panel.

![Change Management tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/dx_change_management.png)

Source tracking automatically tracks metadata changes in sandboxes and scratch orgs, and shows them in the Metadata tab. Data changes, such as adding records or updating picklist values, appear in the Data tab. If source tracking isn’t enabled, add metadata manually from the Metadata tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note The table shows up to 4,000 changes. If source-tracked changes exceed this limit, the table appears empty. To show the changes, restart source tracking, refresh the sandbox, or delete changes from the source tracking table.

To filter and view uncommitted changes, authenticate and connect to Lifecycle Center, previously known as DevOps Center. This filtered view shows the changes since your last commit to Lifecycle Center. You can sort, search, and filter the list by date, org, type of metadata, manual metadata, and uncommitted changes. After you review the changes, commit them directly to the source control repository.

If you're not connected to Lifecycle Center, you can deploy metadata and data together in a single orchestration to a target org. This type of deployment is suitable for solo Salesforce admins or smaller teams.

- **[Add Metadata Manually](https://help.salesforce.com/s/articleView?id=platform.add_metadata_dx_inspector.htm&release=264.0.0&type=5)**  
    The Change Management tab uses source tracking to automatically track metadata files in your org. However, when you require the flexibility to include additional metadata files that source tracking hasn’t pulled automatically, you can add metadata manually.
- **[Commit Changes to Source Repository](https://help.salesforce.com/s/articleView?id=platform.commit_changes_dx_inspector.htm&release=264.0.0&type=5)**  
    Commit changes to your source repository from the Change Management tab. After reviewing the changes, select the ones you want to include in the work item, then commit them to your Lifecycle Center project repository. When you commit changes, DX Inspector stores them in the repository branch created when the work item moved to the In Progress status.
- **[Create a Change Request](https://help.salesforce.com/s/articleView?id=platform.create_change_request.htm&release=264.0.0&type=5)**  
    After you commit changes to an In Progress work item and are ready to share them with team members, start a review from the development environment using DX Inspector. Creating a review moves the work item to In Review status and opens a change request (also called a pull request).

#### See Also

- [Activity History](https://help.salesforce.com/s/articleView?id=platform.dx_inspector_activity_history.htm&release=264.0.0&type=5 "View a chronological timeline of key events in your org, such as commits, deployments, and reviews. Use the Activity History tab in DX Inspector to audit activity and troubleshoot errors.")
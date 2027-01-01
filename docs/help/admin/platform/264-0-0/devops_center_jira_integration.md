---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9865a098965d2512f4cc07531ab659d241831641c68ee0aca2941c557a348ec2
title: Jira Integration with Lifecycle Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_jira_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_jira_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc814435dcaada42a48e3e5bade3922ee49107d7b15529f17ae83fd3533c2342
description: Connect Jira with Lifecycle Center to import Jira work items and retain planning context throughout development. With Jira integration, your team can reduce duplicate data entry, improve collaboration, and gain visibility into work from planning through deployment.
products:
  - Salesforce Platform
release: "264"
---
# Jira Integration with Lifecycle Center

Connect Jira with Lifecycle Center to import Jira work items and retain planning context throughout development. With Jira integration, your team can reduce duplicate data entry, improve collaboration, and gain visibility into work from planning through deployment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

## How Jira Integration Works

The Jira integration connects planning work in Jira with development work in Lifecycle Center. You can import one or more Jira work items into a Lifecycle Center project. For each imported Jira work item, Lifecycle Center creates a work item and stores the Jira work item key and URL for reference.

Imported information is a snapshot. Later changes in Jira don't update the Lifecycle Center work item, and changes in Lifecycle Center, including status changes, don't update Jira.

After import, maintain the Lifecycle Center work item separately so that its information remains current.

## Information Imported from Jira Work Items

Lifecycle Center copies selected information from each Jira work item into a Lifecycle Center work item.

 
| Lifecycle Center Work Item Field | Populated From |
| --- | --- |
| Subject | Jira work item summary |
| Description | Jira work item description |
| Assignee | Selected in Lifecycle Center. The Jira assignee isn't imported. |
| Status | Defaults to New. Jira status values aren't imported or mapped. The new work item always starts in New status regardless of the Jira item's status. |

Other custom work item fields, such as Priority, Labels, Sprint, and Reporter, aren't imported.

Jira projects and work items can use custom status values that don't correspond to Lifecycle Center statuses. Lifecycle Center imports Jira work items in any status, including custom statuses such as Backlog or Pending Approval. Use the project filter or search to narrow results.

## Considerations for Imported Work Items

- Imported information is a snapshot and isn't synced after import. If a Jira work item's summary, description, or assignee changes, manually update the matching fields in the Lifecycle Center work item, or never the Lifecycle Center work item and re-import it to bring in the current summary and description. The new Lifecycle Center work item status always starts at New, and re-importing doesn't change that.
- You can import a Jira work item into multiple Lifecycle Center projects. Each import creates an independent Lifecycle Center work item.
- Jira and Lifecycle Center projects are independent and don't require a one-to-one mapping.
- To exclude previously imported Jira work items from results, select **Hide Previously Imported Work Items**. You can also review the **Imported** column.
- You can edit the Jira work item reference regardless of the Lifecycle Center work item status.
- The integration supports the import of these Jira work types: Epic, Task, Story, Bug, and Sub-task.
- Your org can be connected to only one Jira workspace at a time. To remove the connection, on the Lifecycle Center Home tab, click **Manage Features**. In the Jira Integration section, click the dropdown icon next to **Connected**, and select **Remove Connection**.

For help with common connection and import issues, see [Troubleshoot Jira Integration Issues](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshoot_jira_integration.htm&release=264.0.0&type=5 "Resolve common issues with connecting Jira to Lifecycle Center and importing Jira work items.").

- **[Import Jira Work Items to Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_import_jira_work_items.htm&release=264.0.0&type=5)**  
    Connect your Jira workspace to Lifecycle Center and import Jira work items into a Lifecycle Center project.
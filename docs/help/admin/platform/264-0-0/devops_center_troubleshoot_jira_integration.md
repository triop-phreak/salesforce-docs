---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92de8dd77978c59f765039aec19499cfb6abc19e05addaf53f31a874b90fbefd
title: Troubleshoot Jira Integration Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_troubleshoot_jira_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshoot_jira_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bca11a94b5a9f3bb6401c659135a758145e5bb16d57f3fe8ea339e3a7cdb103
description: Resolve common issues with connecting Jira to Lifecycle Center and importing Jira work items.
products:
  - Salesforce Platform
release: "264"
---
# Troubleshoot Jira Integration Issues

Resolve common issues with connecting Jira to Lifecycle Center and importing Jira work items.

## The Import from Jira Button Isn't Available

Your org might not be connected to a Jira workspace, or the Jira authorization might have expired. On the Lifecycle Center Home tab, click **Manage Features**. In the Jira Integration section, click **Connect** and authorize the connection.

## A Jira Work Item Doesn't Appear in Search Results

Make sure that the project filter is set to the Jira project that contains the work item. To search across the connected Jira workspace, select **All Projects** and search again by work item key or summary.

## The Imported Description Looks Different

Jira descriptions can contain rich formatting that Lifecycle Center renders differently. Review the imported description and adjust its formatting as needed.

## Unable to Connect to a Different Jira Workspace

Your org can be connected to only one Jira workspace at a time. If you try to connect a different Jira site than the one currently linked to your org, Lifecycle Center blocks the attempt.

To switch workspaces, first remove the existing connection. On the Lifecycle Center Home tab, click **Manage Features**. In the Jira Integration section, click the dropdown icon next to **Connected**, and select **Remove Connection**. Then connect to the new workspace.
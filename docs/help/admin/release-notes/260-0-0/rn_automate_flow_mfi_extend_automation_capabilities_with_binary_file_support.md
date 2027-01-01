---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f4b47f24e72dd4f7ea8a43fec2ba274f020354508e1ffbd11d516834f3bd784
title: Extend Automation Capabilities with Binary File Actions (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_mfi_extend_automation_capabilities_with_binary_file_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mfi_extend_automation_capabilities_with_binary_file_support.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b8b9320af3c68be33ea0c7de88f844279ec565874b2ec11cdf3997c0da9acc9
description: "MuleSoft for Flow: Integration file actions support binary file transfers up to 15 MB, enabling your flow to upload and return files, such as email attachments or documents, from an external system. The actions provide a file as a reusable object variable for subsequent flow actions, such as sending a file to an external system."
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Extend Automation Capabilities with Binary File Actions (Generally Available)

MuleSoft for Flow: Integration file actions support binary file transfers up to 15 MB, enabling your flow to upload and return files, such as email attachments or documents, from an external system. The actions provide a file as a reusable object variable for subsequent flow actions, such as sending a file to an external system.

**Where:** This change applies to Salesforce Classic and Lightning Experience in Professional (with API access add-on), Performance, Enterprise, Unlimited editions with the MuleSoft for Flow: Integration add-on license and Agentforce 1 editions. Verify Agentforce 1 edition feature availability with your account executive.

**Who:** To manage MuleSoft for Flow: Integration connections, you need the Manage Integration Connections permission. For full access to flow types and features in Flow Builder—including Einstein and Agentforce for Flow—the Manage Flow permission is required. To create and edit External System Change-Triggered flows in the Automation app regardless of sharing settings, you need Manage Flow, or the Create or Edit Flows and View Flows and View All Non-Admin Flows permissions. To create and edit these flows when they are owned by or shared with you, you need the Create or Edit Flows and View Flows permissions. To use MuleSoft for Flow: Integration templates, you need the Create or Edit Flows or View Flows permission. Non-admins also need the App Framework Manage Template permission to use these templates.

**Why:** For files retrieved or created during a flow run, the actions use standard Salesforce file capabilities by using the ContentDocument object for temporary storage. The actions provide the file as an output variable for use in subsequent flow steps. This feature also provides the Create Records element to add a file attachment to newly created records.

These connectors support binary file actions:

- Jira
- Jira OAuth
- Salesforce

**How:** To retrieve attachments from an external system, add a new action to your flow. In the Action element, select a supported connector, such as Jira or Salesforce, and then choose a file action, for example, Get File from Jira. Configure this action to identify the specific external file. The output provides a ContentDocument object for use later in your flow to process or attach the file to a Salesforce record. For a full list of available file actions, review the specific third-party connector reference page.
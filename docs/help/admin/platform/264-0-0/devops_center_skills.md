---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68f4b558bc4a547e3390de2c5e7ad7562060ea25f9cd068c932e56e21ae07e2d
title: Lifecycle Center Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8f38620ef89493380d63c96ed301bd5756c50645c5ce43d0c99e464f6ffaae2
description: Lifecycle Center skills are reusable instruction packages that enable AI coding tools to set up, query, test, and operate Lifecycle Center according to your team's DevOps standards and workflows.
products:
  - Salesforce Platform
release: "264"
---
# Lifecycle Center Skills

Lifecycle Center skills are reusable instruction packages that enable AI coding tools to set up, query, test, and operate Lifecycle Center according to your team's DevOps standards and workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

## How Lifecycle Center Skills Work

When your request matches a skill's scope, the AI coding tool activates the skill and follows its step-by-step instructions. Skills automatically run the required Git and Salesforce CLI `sf` commands for your org, covering tasks like pipeline setup, work item management, testing, promotion, and conflict resolution, so you don't have to describe the steps or underlying commands.

Skills don't require a specific IDE or conversational interface. They support end-to-end release automation across compatible AI coding tools and headless environments.

For example, tell your AI coding tool:

- "Create a work item for the login page bug fix."
- "Check out work item WI-000123."
- "Mark WI-000123 as ready to promote."
- "Run the test suites before I promote to staging."

## Access Lifecycle Center Skills

Lifecycle Center skills are available in the open-source [sf-skills repository](https://github.com/forcedotcom/sf-skills) on GitHub. The repository includes available skills, setup instructions, and usage examples.

## Lifecycle Center Skills Considerations

- Skill names, file paths, and internal structure can change or be removed between releases. Skills don't carry the same backward-compatibility guarantees as Salesforce APIs or generally available features. For the list of available skills, see the [sf-skills repository](https://github.com/forcedotcom/sf-skills).
- Skills use your authenticated Salesforce Org. Before running a skill, authenticate Salesforce CLI to the target org.
- The sf-skills repository uses DevOps Center-based skill names. This naming reflects the original product and remains unchanged.

#### See Also

- [Create and Assign Work Items](https://help.salesforce.com/s/articleView?id=platform.devops_center_create_assign_work_items.htm&release=264.0.0&type=5 "Use work items to track the progress of changes related to specific objectives, such as user stories or issue fixes. Work items help teams manage changes and releases by providing visibility into the status and progress of changes.")
- [Resolve Merge Conflicts by Using DevOps Center MCP Tools](https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_resolve_usecase.htm&release=264.0.0&type=5 "Resolve merge conflicts by using natural language prompts. The provided prompts are examples that you can customize to suit your needs. The sample response varies based on the LLM that you use.")
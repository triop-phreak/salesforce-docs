---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 791108eefc83de73e7610f71fe0496c5fa4220567dd517102effb170518ff571
title: Build and Troubleshoot Agents Quickly with the Latest Builder Enhancements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_agentforce_builder_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_agentforce_builder_console.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17684813c2072d9ebf7c26c445896d161f4bc0ef6930a96d02003a7b8d962603
description: Troubleshoot your agents more effectively with the new console in Agentforce Builder. The console includes a list of errors and warnings that could interfere with your agent’s performance, such as syntax errors or unexpected values. We also introduced more features that streamline the agent development process, including utility referencing in Canvas view and autocomplete in Script view.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Build and Troubleshoot Agents Quickly with the Latest Builder Enhancements

Troubleshoot your agents more effectively with the new console in Agentforce Builder. The console includes a list of errors and warnings that could interfere with your agent’s performance, such as syntax errors or unexpected values. We also introduced more features that streamline the agent development process, including utility referencing in Canvas view and autocomplete in Script view.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions.

**When:** This change is available starting the week of April 6, 2026.

**How:** Open an agent in the new Agentforce Builder. To address a problem quickly, click an error or warning in the console in Canvas or Script view. The builder opens the element or line with the issue in the view that you’re currently in.

![The console in Agentforce Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_agentforce_builder_console.png)

To reference an existing utility in Canvas view, enter the @ symbol, select **Actions**, and then select the utility.

To use autocomplete in Script view, enter the @ symbol and then use the arrow keys to find the resource that you want to reference. Use the Tab or Enter key to select the resource.

#### See Also

- [_Salesforce Help_: Building Agents in Canvas View](https://help.salesforce.com/s/articleView?id=ai.agent_canvas.htm&language=en_US)
- [_Agentforce Developer Guide_: Agent Script Language Characteristics](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-lang.html#accessing-resources)
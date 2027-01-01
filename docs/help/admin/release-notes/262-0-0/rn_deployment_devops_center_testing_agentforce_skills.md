---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0b680e2ec630df97b9a3611fe8908926e2cc3ac536d4cb4697327feba6bcd51
title: Agentforce Skills for DevOps Center Testing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_deployment_devops_center_testing_agentforce_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_deployment_devops_center_testing_agentforce_skills.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c337eb8aad31539dffc981ca1a815ddd01c312c19658fb16b5284824593f3fff
description: Four new Agentforce skills bring AI-assisted test management directly into your DevOps Center workflow—from configuring providers and quality gates to running suites, analyzing failures, and tracking fixes.
products:
  - Cross Cloud
release: "262"
---
# Agentforce Skills for DevOps Center Testing

Four new Agentforce skills bring AI-assisted test management directly into your DevOps Center workflow—from configuring providers and quality gates to running suites, analyzing failures, and tracking fixes.

**Where:** This change applies to any org where DevOps Center is available. DevOps Center Testing hasn't been tested and isn't recommended for enablement in Government Cloud and Government Cloud Plus.

**When:** This change is available on a rolling basis starting June 26, 2026.

**Who:** DevOps Testing Managers with Agentforce access.

**How:** Install the skills from the [Salesforce Skills Library](https://github.com/forcedotcom/sf-skills) and add them to your agent. Each skill handles a distinct phase of the testing configuration and lifecycle:

- **dx-devops-test-pipeline-configure**: Configures test providers, syncs new suites into a pipeline, and assigns quality gates with pass-rate, severity, and essential-test rules to test suites on a pipeline stage.
- **dx-devops-test-suite-assignments-configure**: Provides AI-driven recommendations for test suites that cover your changes, and assigns or bulk-maps suites to pipeline stages.
- **dx-devops-test-suite-run**: Triggers test suite execution on a stage, polls for results in real time, and reruns a quality gate check after you resolve coverage gaps.
- **dx-devops-test-failures-analyze**: Translates test failures and Code Analyzer violations into plain-language explanations with prioritized fix suggestions, and optionally creates a tracked work item for each failure.

#### See Also

- [_Salesforce Help:_ Set Up DevOps Center Testing](https://help.salesforce.com/s/articleView?id=sf.devops_center_testing_setup.htm&type=5&language=en_US)
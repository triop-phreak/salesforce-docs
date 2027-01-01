---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c38cbac9a1b2e81745ce8df4f472eb164c64a4c14c7ba7e6d9947e7b740d339a
title: Governance Policy Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lifecycle_center_governance_policy_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_policy_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d363f629d392913a587c261ca790f7830b1d31be23abc8780e6309bfee9a9644
description: Policies are grouped into 10 categories based on the type of risk they address. Each category contains a set of policies, and each policy contains a set of rules.
products:
  - Salesforce Platform
release: "264"
---
# Governance Policy Categories

Policies are grouped into 10 categories based on the type of risk they address. Each category contains a set of policies, and each policy contains a set of rules.

 
| Category | Description |
| --- | --- |
| **Security** | Protects against code-level vulnerabilities, unauthorized data access, and common attack vectors including injection, XSS, and CSRF. |
| **Quality** | Enforces coding standards and best practices to reduce technical debt and ensure long-term maintainability. |
| **Agent Behavior** | Restricts coding agents to safe, approved actions and prevents risky or unauthorized behavior. |
| **Operational** | Governs pipeline operations and deployment processes to maintain a traceable, controlled release workflow. |
| **Performance** | Prevents governor limit violations and resource-heavy patterns that degrade scalability in bulk data scenarios. |
| **Architecture** | Enforces layered architecture and modern platform patterns to keep codebases modular and extensible. |
| **Testing** | Ensures every change is validated with meaningful tests that meet coverage requirements before promotion. |
| **Compliance** | Enforces regulatory and organizational compliance requirements across encryption, access controls, and audit logging. |
| **Agent Oversight** | Keeps humans in control of AI agents by requiring human review and approval at key decision points. |
| **AI Models** | Controls which AI models coding agents can use, so development stays on your org's approved models. |

#### See Also

- [Access Policy Controls](https://help.salesforce.com/s/articleView?id=platform.devops_center_governance_access_policy_controls.htm&release=264.0.0&type=5 "Policy controls is your central workspace for reviewing and managing the governance policies and rules active in your org.")
- [Governance Rules](https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_rules.htm&release=264.0.0&type=5 "Each Governance policy is made up of rules. Rules define the specific behavior that Lifecycle Center Governance enforces for coding agents.")
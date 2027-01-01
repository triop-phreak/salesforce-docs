---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c57aafac879f1cf2b4cd32d978633dc2ee54d9b63d5b6d974e929fc6b6a4010
title: Rule Enforcements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lifecycle_center_governance_enforcements.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_enforcements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c810b2eadd3716aa3ee5d2d76cbcdb297fed813cbdb7334a914f2ad5bc338345
description: Each Governance rule maps to an enforcement that checks coding agent activity against that rule.
products:
  - Salesforce Platform
release: "264"
---
# Rule Enforcements

Each Governance rule maps to an enforcement that checks coding agent activity against that rule.

An enforcement is the mechanism that puts a rule into practice — for example, a Code Analyzer check that scans generated code for a specific violation. When you enable a rule, its enforcement applies automatically. You don't configure enforcements separately from the rules they belong to.

Enforcements run at the point of action, before a violation reaches your org, blocking the violation before it can impact your environment.

#### See Also

- [Governance Rules](https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_rules.htm&release=264.0.0&type=5 "Each Governance policy is made up of rules. Rules define the specific behavior that Lifecycle Center Governance enforces for coding agents.")
- [Update Rule Status](https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_update_rule_status.htm&release=264.0.0&type=5 "Turn a rule on or off to control how it's enforced for coding agents.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b79ed33722fdbee68852b4df81b43ddad3282e7c919e9b710b8dd649c32fedba
title: Compliance Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/privacy_center_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.privacy_center_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d187ae45d8169b9a878ff23f67849a16591e8a5509bfe291aebeb8fe247b6aba
description: Discover and resolve potential compliance and risk issues in your Salesforce org with an AI-powered experience. Compliance Agent monitors your org against a configurable compliance framework, surfaces issues before violations occur, and recommends remediation actions for your review and approval.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Compliance Agent

Discover and resolve potential compliance and risk issues in your Salesforce org with an AI-powered experience. Compliance Agent monitors your org against a configurable compliance framework, surfaces issues before violations occur, and recommends remediation actions for your review and approval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with Foundations or Agentforce 1 editions. This feature is available to customers with a Privacy Center license.</td></tr></tbody></table>

Compliance Agent combines Privacy Center's policy engine with Agentforce AI to help you manage compliance across privacy, security, and data governance. The feature includes preloaded global regulations, runs automated daily scans, and recommends remediation steps.

## How Compliance Agent Works

Compliance Agent monitors your org against the regulations that you configure, evaluates your data and settings against compliance rules, and surfaces issues for your review. You approve all remediation actions before the agent executes them.

- Automated daily scans check your org against your active compliance framework and flag potential violations as compliance issues.
- Your compliance score reflects how well your org meets the requirements in your framework and updates after each scan.
- All agent and user actions are recorded in the Audit Log.

## Key Concepts

These concepts help you understand how Compliance Agent works.

Compliance Framework

The set of regulations that the agent uses to evaluate your org. Your framework can include standard regulations provided by Salesforce and user-defined regulations you create from your own documents. Selecting a regulation causes the agent to generate compliance rules.

Compliance Rules

The specific conditions that the agent checks during each scan. Rules are generated automatically from the regulations in your compliance framework.

Compliance Issues

Potential violations identified during a scan. Each issue includes an AI-generated summary, affected objects and fields, risk severity (high, medium, or low), and recommended solutions.

Compliance Score

A score reflecting your org's overall compliance health based on the most recent scan results. The score appears on the home page and updates after each scan.

Audit Log

A record of all actions in Compliance Agent scans and remediation actions with timestamps.

- **[Set Up Compliance Agent](https://help.salesforce.com/s/articleView?id=xcloud.privacy_center_agent_setup.htm&release=264.0.0&type=5)**  
    When you first open the app, a Welcome page opens. Use the setup assistant to configure your compliance environment.
- **[Manage Your Compliance Framework](https://help.salesforce.com/s/articleView?id=xcloud.privacy_center_agent_framework.htm&release=264.0.0&type=5)**  
    Update the regulations in your compliance framework to control what Agentforce in Privacy Center monitors in your org.
- **[View Compliance Rules](https://help.salesforce.com/s/articleView?id=xcloud.privacy_center_agent_rules.htm&release=264.0.0&type=5)**  
    Review the compliance rules generated from the regulations in your framework on the Rules tab.
- **[Discover and Resolve Compliance Issues](https://help.salesforce.com/s/articleView?id=xcloud.privacy_center_agent_remediate.htm&release=264.0.0&type=5)**  
    Review compliance issues identified by Compliance Agent and apply AI-recommended solutions to bring your org into compliance.
- **[Monitor Compliance Activity](https://help.salesforce.com/s/articleView?id=xcloud.privacy_center_agent_audit_log.htm&release=264.0.0&type=5)**  
    Review a record of all actions in the Audit Log tab.
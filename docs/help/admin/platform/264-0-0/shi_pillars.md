---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 256824a3ccfc9854aa65182ddc637ba7f63829714c82bdb9568a88cdb6269d8c
title: Salesforce Health Insights Pillars
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/shi_pillars.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.shi_pillars.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33409ccae2f08dbc6d72ae6219c27cdc0dbe9c0e15ac32f051c35e3213dac696
description: "Salesforce Health Insights surfaces prioritized recommendations across two pillars: Product Adoption and Implementation Health. Product Adoption shows how your org uses Salesforce features and where to increase value. Implementation Health surfaces security, automation, and agentic readiness findings."
products:
  - Platform
release: "264"
---
# Salesforce Health Insights Pillars

Salesforce Health Insights surfaces prioritized recommendations across two pillars: Product Adoption and Implementation Health. Product Adoption shows how your org uses Salesforce features and where to increase value. Implementation Health surfaces security, automation, and agentic readiness findings.

## Product Adoption

- **License Utilization**: Percentage of provisioned user licenses that have actively engaged with Sales Cloud or Service Cloud at least once in the past 30 days. This is a numeric value, not a score.
- **Product Outcomes**: Specific business objectives customers can achieve by using Salesforce features, such as growing the number of customers, improving pipeline, and improving customer loyalty. Outcomes appear as Locked when no features within them are in use and switch to Unlocked when at least one feature within that outcome is used.
- **Feature Recommendations**: Up to five recommendations per outcome with the highest potential return on investment, updated monthly based on your org's configuration, feature set, and usage patterns.

## Implementation Health

Implementation Health provides on-demand and near-real-time findings across three domains. To run a scan, click **Run New Scan**. Run a new scan at most once per week.

Findings are categorized by severity to help you prioritize remediation.

  
| Severity | Description | Example |
| --- | --- | --- |
| Critical | Immediate action required; high security risk | MFA not enabled org-wide |
| High | Significant risk; prioritize remediation | Guest user access too permissive |
| Medium | Address this; moderate risk | Inactive users with active sessions |
| Low | Minor issue; address in next cycle | Field-level security gaps in non-sensitive objects |
| Compliant | Control is passing; no action needed | Password policies meet Salesforce mandates |
| Mandatory | Baseline security controls Salesforce requires all orgs to meet. Applies only to the Security domain. | MFA enforcement for SSO and direct logins |

- **Security**: Evaluates configurations against Salesforce security baselines to identify vulnerabilities and recommend remediation steps. Covers Multi-Factor Authentication (MFA), Single Sign-On (SSO), and identity, OAuth and OpenID Connect, and password policies.
- **Process Automation**: Analyzes your org's active metadata to identify technical debt, deprecated features, and risks to your business processes. Flags legacy components including Workflow Rules, legacy actions (such as Field Updates, Email Alerts, Tasks, and Outbound Messages), and trigger types that need migration to Record-Triggered Flows.

## Data Refresh Rates

This table shows how often each data type in Salesforce Health Insights updates.

  
| Data Type | Refresh Cadence | Notes |
| --- | --- | --- |
| Product Outcomes | Weekly | Reflects the latest feature usage |
| License Utilization | Monthly | Based on monthly active user data |
| Recommendations (Product Adoption) | Weekly | AI-generated; based on org configuration and usage patterns |
| Implementation Health next best actions | On-demand | Near real-time; runs when the user initiates a scan |
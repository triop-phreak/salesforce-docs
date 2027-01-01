---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a0d66dbf090b8e6ad7bdc0addd58a6dd7657c613516ec9c7c914513dfe38964
title: Security Insight - Security Center Extension (Add-On) Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_security_insight_security_center_extension_add_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_security_insight_security_center_extension_add_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 975c95c288882e2a146d441ee32205656f5c88344e60a8cf3b5b972f411684a9
description: The detailed insight lenses display a set of scores. The scores are based on the risk rating for each security insight, finding and help in prioritizing what comes first in remediation activities.
products:
  - Security
release: "264"
---
# Security Insight - Security Center Extension (Add-On) Control

The detailed insight lenses display a set of scores. The scores are based on the risk rating for each security insight, finding and help in prioritizing what comes first in remediation activities.

## Control Name

Security Insight - Security Center Extension (Add-On)

## Control Overview

Automated scoring and risk-prioritized insights on Salesforce security posture that help identify misconfigurations, excessive access, and gaps against best practices and policies.

## Description

Uses Security Center Extension’s Security Insights to evaluate org configuration, data classification, and access settings, then assigns scores and qualitative risk ratings to highlight key risks and remediation priorities.

## Recommended Configuration

Define qualitative risk ratings and threshold scores for each Insight, align them with your company’s risk tolerance, and set a target score for each lens or Insight category.

## Security Impact

Improves visibility into misconfigurations and over-privileged access, reduces the likelihood of data exposure or policy violations, and supports maintaining a least privilege and compliant security posture.

## Business Impact

Reduces audit and breach-response effort, supports regulatory reporting, and enables more efficient prioritization of remediation and security tech-debt work, lowering overall operational and compliance risk.

## Security Risk If Not Configured

Missing qualitative risk ratings for data insights, inconsistent risk prioritization, and reduced ability to detect and focus on high-risk misconfigurations or access patterns.

## Threat Scenarios

Misconfigured or absent data classification fails to identify and protect sensitive data, allowing unauthorized access to critical information.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Risk increases when visibility into misconfigurations and excessive access is limited, which could affect overall security posture.

## Higher Risk When

Org stores highly sensitive or regulated data, has many admins or integrations, limited manual security review processes, or frequent configuration changes without strong change management.

## Low Risk When

Org holds only low-sensitivity data, has simple and tightly controlled access models, strong independent security monitoring, and minimal configuration or integration change velocity. Org already has a strong Health Check Score, completes ATHRs, and Security Health Review Reports and has addressed findings.

## Business and Integration Considerations

Strongly recommended. Integrate Security Insights outputs into existing risk registers, SIEM or GRC workflows, and security operations processes for tracking remediation.

## Security Health Review Guidance

Strongly recommended.

#### See Also

- [Security Insights Lens Information and Scoring in Secure](https://help.salesforce.com/s/articleView?id=platform.sc_ext_score_insights.htm&type=5&language=en_US)
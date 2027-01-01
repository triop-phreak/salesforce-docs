---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c266cf2189595aa66add18c7661c0566e10814bcdcf2af8f3b40e0267e12d4d
title: Manage Security Investigations in Security Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_investigations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_investigations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7368d8c8e3a8e9df9fa8c59ed6aa24da99c467cb46a9f58961550aa8d5aee9b
description: Security Center gives you visibility and control over investigations for security detections—such as credential stuffing, login anomalies, or API anomalies—that occur within your organization. Remediation plans guide you to take action to contain and remediate threats. Need to test your plans, steps, and process? Generate a test threat detection event.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage Security Investigations in Security Center

Security Center gives you visibility and control over investigations for security detections—such as credential stuffing, login anomalies, or API anomalies—that occur within your organization. Remediation plans guide you to take action to contain and remediate threats. Need to test your plans, steps, and process? Generate a test threat detection event.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

## Security Investigation Stages

Every security investigation follows a pre-defined remediation plan based on standard threat detection types, such as credential stuffing, login anomalies, or API anomalies. As plan steps are completed, the investigation moves through a series of stages, such as Detected, Triaging, and Investigating. Not all detections are determined to be threats, so some investigations won't reach the final stages.

Detected

Salesforce has detected a potential security threat.

Triaging

The detection is being triaged.

Investigating

The detection is being investigated.

Validated Threat

The detection has been validated as a threat.

Containment

The security detection is being contained.

Remediated

The security detection is remediated.

![Security Center Investigations dashboard showing investigations in six stages: Detected, Triaging, Investigation, Validated Threat, Containment, and Remediated. Some investigations are marked as Test investigations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_investigations_dashboard.png)

![Detail from a Login Anomaly security investigation on October 16, 2026. Its stage is Investigating. The image shows details for logins from Germany and the United States four minutes apart, meaning that the login anomaly is impossible travel. A world map is also shown with the locations marked.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_investigation_detail.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example

For example, if a user within your org logs in from multiple IP addresses using the same username and password, a login anomaly threat is detected. The investigation appears on the Security Investigations dashboard in the Detected column as Login Anomaly.

Your org's security admin clicks the investigation card to learn more and take required steps according to the associated remediation plan, Login Anomaly Remediation. The plan has six steps that require user action: validate anomaly, freeze user, terminate active sessions, reset password, harden security controls, and notify stakeholders. The admin takes each action directly from the investigation's detail page and marks each one as complete. They update the investigation stage as they go. When all steps are complete, the investigation moves to the Remediated stage as shown on the detail page and the Security Investigations dashboard.

- **[Create or Modify a Remediation Step for a Security Investigation Remediation Plan](https://help.salesforce.com/s/articleView?id=xcloud.security_center_investigations_create_step.htm&release=264.0.0&type=5)**  
    Security Center's Security Investigations feature includes several pre-defined remediation plans and remediation steps. Remediation steps tell a remediation plan what actions need to be followed to remediate security detections. A step can have multiple versions, but only one version can be active at a time. An active step can be used in multiple remediation plans.
- **[Create and Configure a Security Investigation Remediation Plan Version](https://help.salesforce.com/s/articleView?id=xcloud.security_center_investigations_create_plan.htm&release=264.0.0&type=5)**  
    Security Center's Security Investigations feature comes with several pre-defined remediation plans and plan steps. A remediation plan lets you specify the steps and actions to take to resolve security findings, such as session hijackings and login anomalies. You can use a plan as is or modify it by creating and activating a new version and adding or rearranging steps as needed. Generate test threat detection events if needed to refine your remediation plans and steps.
- **[Monitor and Remediate Security Investigations in Security Center](https://help.salesforce.com/s/articleView?id=xcloud.security_center_investigations_view.htm&release=264.0.0&type=5)**  
    When your organizations has a security investigation in progress, you can move it through remediation stages from a kanban-style dashboard or a list. View investigation details, including its stage and a timeline of events. Take recommended actions to remediate the detection if needed based on a pre-defined plan.
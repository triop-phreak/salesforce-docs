---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0865e61f6198e7506afc7af1f6a7dfde08370dff04b8f3c660706a1012925bb3
title: Security Settings and Compliance Monitoring in Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_security_settings_and_compliance_monitoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_security_settings_and_compliance_monitoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5771144668fb98e43cd6718cba2aed252d82bbc26a0b8a495665e20dd648020f
description: Salesforce Government Cloud Plus provides a set of FedRAMP-recommended password policies, session security settings, and compliance monitoring tools that help agencies harden their org configuration and maintain that posture over time. Security Health Check offers interactive scoring against agency baselines, while the Metadata API enables machine-readable exports, drift detection, and programmatic remediation at enterprise scale.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Security Settings and Compliance Monitoring in Government Cloud

Salesforce Government Cloud Plus provides a set of FedRAMP-recommended password policies, session security settings, and compliance monitoring tools that help agencies harden their org configuration and maintain that posture over time. Security Health Check offers interactive scoring against agency baselines, while the Metadata API enables machine-readable exports, drift detection, and programmatic remediation at enterprise scale.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small version"><colgroup><col style="width:25%"> <col style="width:75%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Version</td><td class="slds-cell-wrap" style="vertical-align:top;">1.0</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Last Updated</td><td class="slds-cell-wrap" style="vertical-align:top;">May 2026</td></tr></tbody></table>

A securely configured Salesforce Government Cloud Plus org requires both initial hardening and continuous monitoring. Initial hardening involves applying recommended settings for two core areas:

- **Password Policies:** Control password strength, expiration, history, complexity, lockout behavior, and reset workflows to ensure authenticators meet government requirements.
- **Session Security Settings:** Control how sessions are established, timed out, locked, and protected against attacks such as clickjacking, cross-site request forgery (CSRF), and session hijacking.

Configuring these settings is a point-in-time action. Maintaining compliance requires tools that can continuously compare your org's configuration against a known-good baseline, detect unauthorized changes, and enforce standards across all environments.

Security Health Check provides an interactive dashboard in Setup that scores your org against the Salesforce Baseline Standard or a custom agency baseline. Up to five custom baselines can be uploaded, allowing agencies to score against regulation-specific or mission-specific standards. Health Check covers a wide array of configuration controls and allows administrators to remediate failing settings directly from the dashboard.

Metadata API extends compliance monitoring to a programmatic, enterprise-grade capability. Security configurations—Password Policies, Session Settings, Network Access, and Permission Sets—can be extracted as machine-readable XML using the retrieve() call. These files can be stored in a version control system (such as Git) to create an immutable configuration history. This enables:

- **Drift Detection:** Comparing a current export against a baseline immediately surfaces unauthorized changes.
- **Change Tracking:** Version control provides a granular audit trail showing exactly what changed, when, and by whom.
- **Peer Review:** Security changes can be managed through pull requests, requiring oversight before deployment.
- **Programmatic Remediation:** The deploy() call allows administrators to push corrected configurations back to the org—enabling mass remediation across Developer, Sandbox, and Production environments simultaneously.

## Metadata API to Automate and Export Org Security

While the Security Health Check provides an excellent interactive dashboard for identifying vulnerabilities, enterprise governance requires a scalable, programmatic approach to security management. To satisfy compliance standards regarding machine-readable exports and API-based configuration management, security architects can leverage the Metadata API. This API enables organizations to treat security configurations not just as administrative tasks, but as a manageable data asset—ensuring consistency, auditability, and rapid remediation across all environments.

**Machine-Readable Exports for Compliance**

The Metadata API utilizes the retrieve() call. This function allows administrators to extract configuration data from an organization and save it as XML files. Unlike UI screenshots or manual checklists, these XML exports provide a precise, readable definition of your organization's security posture, including Password Policies, Session Settings, and Network Access controls. By automating these retrievals, organizations can archive the exact state of their security controls at any point in time, satisfying strict audit retention policies.

**Key Security Metadata Types**

To effectively manage security via the API, architects should focus on specific metadata types that map to critical controls:

- **SecuritySettings:** This is a primary container for org-wide security controls, including Session Settings, Password Policies, and Network Access settings.
- **PermissionSet:** This type defines the specific collection of permissions and access settings assigned to users, allowing for granular control over what users can do within the org.
- **NetworkAccess:** Often managed within SecuritySettings or Profile IP ranges, this controls the IP addresses from which users can log in.
- **AiSettings:** As organizations adopt Agentforce, types such as EinsteinAISettings and AgentPlatformSettings become critical for governing how AI agents interact with data and users.

- **[Configure Security Settings and Monitor Compliance in Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_configure_security_settings_and_monitor_compliance.htm&release=264.0.0&type=5)**  
    Apply recommended password policies and session security settings to your Salesforce Government Cloud Plus org, then use Security Health Check and the Metadata API to validate your configuration, detect drift, and remediate deviations at scale.
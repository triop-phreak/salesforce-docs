---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8628a7b160acf24b0f87fcd9747cd478bb75c64bf857d5037db7e0b7ae01866
title: Secure Configuration in Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_secure_configuration_guide.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_secure_configuration_guide.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 952955e1f661be9afb7ec98a215a26ee3c801701b5e51a8ecc5da70ac5d14c67
description: The Salesforce Government Cloud Plus - Secure Configuration Guide (SGC) is designed to meet the 10 new Secure Configuration requirements introduced by FedRAMP by providing simple, easy to follow, easy to understand guidance and instructions for securely configuring your Salesforce Government Cloud Plus Organization (Org). Our goal is to move beyond basic compliance by offering transparent insights into the security implications of specific settings. By following this guide, Public Sector customers can ensure that their Salesforce Org is protected against evolving threats while maintaining full visibility into the security impact of common configuration choices.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Secure Configuration in Government Cloud

The Salesforce Government Cloud Plus - Secure Configuration Guide (SGC) is designed to meet the 10 new Secure Configuration requirements introduced by FedRAMP by providing simple, easy to follow, easy to understand guidance and instructions for securely configuring your Salesforce Government Cloud Plus Organization (Org). Our goal is to move beyond basic compliance by offering transparent insights into the security implications of specific settings. By following this guide, Public Sector customers can ensure that their Salesforce Org is protected against evolving threats while maintaining full visibility into the security impact of common configuration choices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience,</strong> <strong>Enterprise,</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small version"><colgroup><col style="width:25%"> <col style="width:75%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Version</td><td class="slds-cell-wrap" style="vertical-align:top;">1.0</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Last Updated</td><td class="slds-cell-wrap" style="vertical-align:top;">May 2026</td></tr></tbody></table>

These 10 new SGC requirements along with Salesforce’s high-level approach can be found below:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Requirement</strong></td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Description</strong></td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Salesforce Approach</strong></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">SCG-CSO-RSC</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Recommended Secure Configuration</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Detailed guidance on Top-Level Administrator and other privileged accounts along
            with security settings.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">SCG-CSO-AUP</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Use Instructions</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Instructions are included in relevant sections of our System Security Plan
            (SSP).</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">SCG-CSO-PUB</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Public Guidance</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Guidance is publicly available and part of FedRAMP Package.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">SCG-CSO-SDF</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Secure Defaults</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Salesforce includes a robust set of security features enabled by default.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;"><strong>Enhanced Capabilities</strong></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">SCG-ENH-CMP</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Comparison Capability</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Security Health Check compares security settings against secure
            baselines.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">SCG-ENH-EXP</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Export Capability</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Security settings can be exported via Salesforce Metadata API.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">SCG-ENH-API</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">API Capability</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Security settings can be configured via Salesforce Metadata API.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">SCG-ENH-MRG</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Machine-Readable Guidance</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Guidance available in JSON and Markdown.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">SCG-ENH-VRH</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Versioning and Release History</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Included Revision and Release History.</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note Individual customer responsibilities and use cases will vary and customers are solely responsible for making an independent risk-based determination regarding whether their own usage of Salesforce meets their applicable regulatory and other requirements. Please contact your Account Executive for additional information.

- **[Administrator Accounts in Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_administrator_accounts.htm&release=264.0.0&type=5)**  
    Salesforce Government Cloud Plus administrator accounts are the highest-privilege accounts in your org, with sweeping control over user access, security settings, and compliance configurations. Understanding how these accounts work—and the government-specific requirements that govern them—is foundational to maintaining a secure, FedRAMP-compliant Salesforce implementation.
- **[Multi-Factor Authentication in Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_multifactor_authentication.htm&release=264.0.0&type=5)**  
    Multi-factor authentication (MFA) is a contractual requirement for all Salesforce Government Cloud customers. Understanding how MFA works across direct logins, external Experience Cloud sites, and single sign-on (SSO) configurations helps your agency enforce strong authentication consistently and avoid gaps in coverage. These recommended settings ensure that customers configure their Salesforce Orgs in a secure and compliant manner to meet customer defined and industry specific requirements.
- **[Data Classification and Protection in Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_data_classification_and_protection.htm&release=264.0.0&type=5)**  
    Salesforce Government Cloud Plus provides a layered approach to data governance—from classifying fields by sensitivity level to encrypting data at rest, tracking change history for forensic audits, and masking sensitive information before it reaches AI models or sandbox environments. Understanding these capabilities helps your agency select and implement the right protections for your compliance posture and data handling requirements.
- **[Security Settings and Compliance Monitoring in Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_security_settings_and_compliance_monitoring.htm&release=264.0.0&type=5)**  
    Salesforce Government Cloud Plus provides a set of FedRAMP-recommended password policies, session security settings, and compliance monitoring tools that help agencies harden their org configuration and maintain that posture over time. Security Health Check offers interactive scoring against agency baselines, while the Metadata API enables machine-readable exports, drift detection, and programmatic remediation at enterprise scale.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1a509cc5ec6a2dbd8d56a3b5c22660f702ce35f999e6a1e6da3803d273f94e0
title: Proactively Improve Org Health with Advisements (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advisements_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advisements_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67e70f489dec49e21a999838239fc9e307cbff5a9ec7acd569ca2da697cb4a3e
description: Advisements is an in-app experience that delivers intelligent, org-specific recommendations directly to admins with step-by-step remediation guidance for improving implementation health. Each advisement is automatically tracked and verified for completion, giving you clear visibility into your org's health.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Proactively Improve Org Health with Advisements (Beta)

Advisements is an in-app experience that delivers intelligent, org-specific recommendations directly to admins with step-by-step remediation guidance for improving implementation health. Each advisement is automatically tracked and verified for completion, giving you clear visibility into your org's health.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Advisements is a pilot or beta service subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Why Use Advisements

Salesforce implementation health requires checking multiple tools and manually piecing together signals across your org. Advisements aggregates and prioritizes health-impacting action items into a single, cohesive view so you can act on the most critical issues first.

Advisements helps you:

- **Aggregate tech debt**: Get a single view of org health action items across the Salesforce ecosystem.
- **Address security and risk**: The advisement engine checks for potential critical vulnerabilities or known system limit risks and routes recommended actions directly to you for remediation.
- **Stay proactive**: If the system detects org-specific vulnerabilities, it delivers the identified issues and resolution steps straight to you within your flow of work.

## How Advisements Work

The advisement system continuously analyzes org-specific signals to identify implementation health risks. When the system detects a risk, it generates an advisement and surfaces it to admin users in-app for your review and necessary action. Customers are responsible for regularly monitoring these notifications and ensuring the appropriate personnel are assigned to evaluate and execute the recommended actions. Once you complete the recommended actions, the system automatically verifies completion based on your org's telemetry and configuration.

## What's in an Advisement

Each advisement has three sections:

- **Findings**: Context, potential impact, and analysis of issues detected in your org, including supporting data in tabular format.
- **Recommended Actions**: Steps to resolve the issue. Some actions are automatically tracked for completion. Others are informational.
- **Details**: Secondary fields including status, priority, owner, and due date.

## Focus Areas

Advisements evaluates your org against a growing pool of 14+ advisements across four focus areas—you see only the advisements that trigger based on your org's telemetry and configuration:

- **Tool/Feature Adoption**: Activate Proactive Monitoring and configure critical alerts for real-time visibility into org limits and high-risk activity. Enable the Licensing Events tool to control when Salesforce applies license provisioning to your org.
- **Configuration Cleanup and Modernization**: Migrate from retired Workflow Rules and Process Builder to Salesforce Flow. Replace outdated Visualforce pages with Lightning Web Components. Stop using the deprecated SOAP API `login()` method before its Summer '27 retirement.
- **Change Preparedness, Testing, and Deployment**: Deploy changes at off-peak hours. Run Scale Center after major deployments to catch performance bottlenecks. Use ApexGuru Insights to detect Apex code issues before they affect users.
- **Availability Best Practices**: Reduce risks to org stability and security posture. Enable SSO to enforce centralized identity policies. Turn on Security Health Check notifications to stay ahead of score changes. Use the hard-delete option for bulk API deletions to prevent Recycle Bin buildup from affecting database performance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Advisements provide recommendations to assist with org health but are not exhaustive and do not replace comprehensive security audits. Customers are responsible for evaluating the provided recommendations and implementing the necessary configuration changes.

- **[Set Up Advisements (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.advisements_setup.htm&release=264.0.0&type=5)**  
    As a Salesforce admin, turn on Advisements (beta) from Setup to start generating org-specific health recommendations. If you use a cloned or custom Salesforce admin profile, also make Advisements (beta) visible in the App Launcher.
- **[Advisements (Beta) FAQ](https://help.salesforce.com/s/articleView?id=xcloud.advisements_faq.htm&release=264.0.0&type=5)**  
    Get answers to common questions about Advisements (beta).
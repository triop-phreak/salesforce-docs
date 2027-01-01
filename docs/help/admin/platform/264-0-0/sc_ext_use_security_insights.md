---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d23add804c8532b8b7a151997b6d779895e737d00f164876c6a6994d4f7e4810
title: Security Insights in Secure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sc_ext_use_security_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sc_ext_use_security_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85bf5a0973af1cfd3197e3a984bf64f5dd4272439fa3ae3ef1cbcd2ffe4cbc2c
description: Security Insights is an automated tool that generates a risk-prioritized list of security gaps, and helps you decide where risk mitigation efforts should be focused. For example, security analysts can identify and address risky configurations and deviations from best practices, and then recommend setting enhancements that align settings with security policies.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Security Insights in Secure

Security Insights is an automated tool that generates a risk-prioritized list of security gaps, and helps you decide where risk mitigation efforts should be focused. For example, security analysts can identify and address risky configurations and deviations from best practices, and then recommend setting enhancements that align settings with security policies.

## The Security Insights Tab

The Security Insights tab enables you to rapidly review the overall security posture, perform a security review of key metrics, compare existing settings with best practices, customize risk ratings, exclude items, gain improvement insights, view previous results, and print action plans. Key features include:

- Rapidly review the overall security posture within Salesforce.
- Perform a security review of key metrics, which are broken down into six lenses.
- Compare existing security settings against recommended best practices.
- Custom configuration of risk ratings and insight scoring.
- Exclude individual items within graphs, or entire graphs, to align Salesforce to your Org’s security.
- Gain insights for improving your security score by making configuration updates within Salesforce.
- View previous analysis results using the Time Machine.
- Print out an Action Plan as a PDF file to obtain details on improving your score.

## Security Insights Categories

Security Insights categorizes Salesforce security into six lenses through which the org in being analyzed:

- Data Protection
- Integration
- Data Loss Prevention
- Access Control (Authentication)
- Security Model (Authorization)
- Monitoring

The lenses contain a collection of insights, each of which identify potential risks in the configuration of the Salesforce org. Some insights automatically score risks, while others are informational.

The Security Insights tab displays gauges for the six lenses with a percentage score

![The Security Insights tab includes six lenses with a percentage score](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/sc_ext_insights_security_insights.png)

## Running an Analysis

To start a Security Insights analysis, click the Analyze button.

A Security Insights Analysis modal pops up, displaying the current analysis job's progress. The analysis leverages the work done on the Data Classification tab to assess how well sensitive data is protected in the Org. This window can be closed without affecting the job.

The job progress modal can be reopened by clicking the View Progress button.

When the analysis is complete, the Security Insights tab reloads, and the lenses are given scores based on the findings of the analysis.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note After an initial analysis is performed, the Analyze button is replaced with an Analyze Again... button.

For every analysis after the initial one, a history report of changes is available. Click View Change Details to review the Detailed Risk Report. You can download the report by clicking Export Detailed Risk Report.

- **[Security Insights Lens Information and Scoring in Secure](https://help.salesforce.com/s/articleView?id=platform.sc_ext_score_insights.htm&release=264.0.0&type=5)**  
    The detailed insight lenses display a set of scores. The scores are based on risk rating for each security insights finding and help in prioritizing what comes first when it comes to remediation activities.
- **[Perform a Guided Risk Assessment](https://help.salesforce.com/s/articleView?id=platform.sc_ext_perform_risk_assessment.htm&release=264.0.0&type=5)**  
    The Guided Risk Assessment focuses on capturing business context for an org, which can then be combined with specific high risk setting observations without requiring extensive data classification, risk rating, and risk scoring configuration.
- **[Include and Exclude Insights from Scoring](https://help.salesforce.com/s/articleView?id=platform.sc_ext_exclude_insights.htm&release=264.0.0&type=5)**  
    You can exclude entire insights or specific entries from an org’s risk-weighted scoring. Excluding an entire insight will omit that insight from being scored within the specific lens. Excluding an individual insight entry will omit the specific entry within the list from being scored. Consider, for example the Data Protection and Clasification lens, which includes an insight called profiles with access to high-risk fields. You can exclude risk profiles that aren't assigned to any user since these profiles don't contribute to the organization’s risk.
- **[Security Insights Lenses in Secure](https://help.salesforce.com/s/articleView?id=platform.sc_ext_know_security_lenses.htm&release=264.0.0&type=5)**  
    The Security Insight lenses display a collection of insights, each of which identifies potential risks in the configuration. Customize the UI of the lenses according to your needs. Your customizations are saved for future sessions.
- **[Managing Security beyond Health Check with Secure](https://help.salesforce.com/s/articleView?id=platform.sc_ext_enhance_health_check.htm&release=264.0.0&type=5)**  
    Salesforce Health Check provides a basic security overview, but lacks in-depth analysis. Adding Secure offers a more comprehensive assessment including data identification, risk prioritization, and detailed analysis. Using both provides robust data protection.
- **[Create a Read-Only User for Security Insights in Secure](https://help.salesforce.com/s/articleView?id=platform.sc_ext_create_read_only_user_security_insights.htm&release=264.0.0&type=5)**  
    Retain a secure Salesforce environment and reduce the risk of unwanted changes to security settings by designating users as read-only. Give stakeholders access to security insights and permission to download lens-related data, without the ability to run jobs, configure risk ratings, or update scoring policies.
- **[Security Insights Alerts](https://help.salesforce.com/s/articleView?id=platform.sc_ext_security_insights_alerts.htm&release=264.0.0&type=5)**  
    Security Insights offers alerts that can be created, configured, and subscribed to.
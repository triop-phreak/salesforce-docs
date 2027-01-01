---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 674b28f9433c637a9f0faae375179fce2df69a9757a80c54823fffceacbb98c8
title: Security Health Review Tool
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_health_review_tool_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_health_review_tool_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4656a3317d8c044182b5a8f702435e3198531afcb78a8f089e0ba43e23232a62
description: The Security Health Review Tool identifies security gaps in an org’s configuration and provides recommendations to strengthen your Salesforce security posture.
products:
  - Security
release: "264"
---
# Security Health Review Tool

The Security Health Review Tool identifies security gaps in an org’s configuration and provides recommendations to strengthen your Salesforce security posture.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Security Health Review has moved to Salesforce Health Insights.

Your Security Health Review findings are in [Salesforce Health Insights](https://help.salesforce.com/s/articleView?id=005389434&type=1&language=en_US), with broader org health recommendations and guidance. Access it from the App Launcher.

Watch how to use the Security Health Review tool to protect your data.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important The Security Health Review Tool is available exclusively to Signature Success Plan customers on Salesforce Platform. Contact your Customer Success Manager if you have more questions.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_tip.png)

Tip Some features, including the new Mandatory signal category, only take effect in new reports. Generate a new report to use the latest features.

Security on the Salesforce Platform follows a shared responsibility model. Salesforce protects the underlying infrastructure, while customers are responsible for managing their own environment’s security settings based on their specific org needs.

The relevant Salesforce terms of service or applicable subscription agreements exclusively dictate the rights and obligations of each party.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Salesforce provides the information and recommendations in good faith, based on our understanding at the time of the assessment. Salesforce provides these security best practices for informational purposes only.

- **[Access and Use the Security Health Review Tool](https://help.salesforce.com/s/articleView?id=xcloud.shr_access_and_use_the_security_health_review_tool.htm&release=264.0.0&type=5)**  
    The Security Health Review tool provides an expert-grade assessment of your org’s security posture by analyzing metadata signals directly in Salesforce Setup. Use it to identify critical security findings, track remediation progress, and maintain compliance with Salesforce security standards.
- **[Review and Manage Security Health Review Findings](https://help.salesforce.com/s/articleView?id=xcloud.shr_review_manage_findings.htm&release=264.0.0&type=5)**  
    Use the Security Health Review findings view to investigate security gaps in your org, track remediation progress, and document compensating controls or risk decisions.
- **[Assign Access to the Security Health Review Tool](https://help.salesforce.com/s/articleView?id=xcloud.shr_assign_tool_access.htm&release=264.0.0&type=5)**  
    Control who can view and manage Security Health Review reports and findings using two dedicated system permissions: View Health Assessments and Manage Health Assessments.
- **[Enable the Health Assessments Agent](https://help.salesforce.com/s/articleView?id=xcloud.shr_enable_health_assessments_agent.htm&release=264.0.0&type=5)**  
    The Health Assessments Agent is an Agentforce-powered AI assistant that helps you interpret and act on your Security Health Review findings directly within Setup.
- **[Review Identity and Authentication Controls](https://help.salesforce.com/s/articleView?id=xcloud.shr_identity_authentication_controls.htm&release=264.0.0&type=5)**  
    Learn about identity and authentication controls.
- **[Review Authorization and Access Management](https://help.salesforce.com/s/articleView?id=xcloud.shr_authorization_access_management.htm&release=264.0.0&type=5)**  
    Learn about authorization and access management.
- **[Review Network Security and Access Restrictions](https://help.salesforce.com/s/articleView?id=xcloud.shr_network_security_access_restrictions.htm&release=264.0.0&type=5)**  
    Learn about network security and access restrictions.
- **[Review Data Protection and Encryption](https://help.salesforce.com/s/articleView?id=xcloud.shr_data_protection_encryption.htm&release=264.0.0&type=5)**  
    Learn about data protection and encryption.
- **[Review Data Governance - Data Privacy, Classification and Retention](https://help.salesforce.com/s/articleView?id=xcloud.shr_data_governance_data_privacy_classification_retention.htm&release=264.0.0&type=5)**  
    Learn about data governance using data privacy, classification, and retention.
- **[Review Logging, Monitoring, and Auditability](https://help.salesforce.com/s/articleView?id=xcloud.shr_logging_monitoring_auditability.htm&release=264.0.0&type=5)**  
    Learn about logging, monitoring, and auditability.
- **[Review Application and Platform Security](https://help.salesforce.com/s/articleView?id=xcloud.shr_application_platform_security.htm&release=264.0.0&type=5)**  
    Learn about application and platform security.
- **[Review API and Integration Security](https://help.salesforce.com/s/articleView?id=xcloud.shr_api_integration_security.htm&release=264.0.0&type=5)**  
    Learn about API and integration security.
- **[Review AI, Agentforce, and Automation Security](https://help.salesforce.com/s/articleView?id=xcloud.shr_ai_agentforce_automation_security.htm&release=264.0.0&type=5)**  
    Learn about AI, Agentforce, and automation security.
- **[Review Salesforce Experience Site and Customer's Customer Management](https://help.salesforce.com/s/articleView?id=xcloud.shr_salesforce_experience_site_and_customer_s_customer_management.htm&release=264.0.0&type=5)**  
    Learn about the Salesforce Experience Site and Customer's Customer Management.
- **[Review Third-Party Apps and Managed App Security Controls](https://help.salesforce.com/s/articleView?id=xcloud.shr_third_party_apps_and_managed_app_security_controls.htm&release=264.0.0&type=5)**  
    Learn about third-party apps and managed app security controls.
- **[Review Mobile Security](https://help.salesforce.com/s/articleView?id=xcloud.shr_mobile_security.htm&release=264.0.0&type=5)**  
    Learn about mobile security.
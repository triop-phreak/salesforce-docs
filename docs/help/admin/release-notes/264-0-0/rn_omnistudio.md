---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c42818137832c00c143e7465e4b94c5520b57ebf1e9eb5f5e6e23badac7f0ad
title: Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed9d006ae27670f84fec82b8cc97a72c69500cdc66eca734ac766c8b4befa43a
description: Omnistudio provides a comprehensive, low-code suite of services and components, designed to build engaging, industry-specific digital experiences. It accelerates the path from development to production, enabling you to create guided customer interactions by using data from Salesforce and external sources.
products:
  - Cross Cloud
release: "264"
---
# Omnistudio

Omnistudio provides a comprehensive, low-code suite of services and components, designed to build engaging, industry-specific digital experiences. It accelerates the path from development to production, enabling you to create guided customer interactions by using data from Salesforce and external sources.

- **[Protect Omnistudio Data with Advanced Security Checks](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnistudio_advanced_security_checks.htm&release=264.0.0&type=5)**  
    Keep the data in Omniscripts, Flexcards, Data Mappers, and Integration Procedures secure and available only to users with the right access. On the standard runtime, Salesforce strengthened the security checks further to maintain a secure environment for internal users, authenticated Experience Cloud users, and guest users. Some checks are on by default. Checks that can change how existing components behave are off by default so that you can test them in a sandbox before you turn them on in production.
- **[Protect Data in Omnistudio for Managed Packages with Advanced Security Checks](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnistudio_advanced_security_checks_managed_package.htm&release=264.0.0&type=5)**  
    Keep the data in Omniscripts, Flexcards, Vlocity Cards, Data Mappers, and Integration Procedures secure and available only to users with the right access. On the managed package runtime, Salesforce strengthens the security checks further to maintain a secure environment for internal users, authenticated Experience Cloud users, and guest users. Some checks are on by default, but checks that can change how existing components behave are off by default so that you can test them in a sandbox before you turn them on in production.
- **[Approved Named Credential Callouts for Omniscript HTTP Actions](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnistudio_named_credential_callouts.htm&release=264.0.0&type=5)**  
    In Spring '27, Omnistudio strengthens the authorization of Named Credential callouts for Omniscript HTTP Actions by default. We recommend that you apply this change in Winter '27. To apply this change in Winter '27, turn on the RuntimeSecurityUpdates flag.
- **[Refined Record Access Checks for Omniscript PDF Actions](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnistudio_pdf_action_access_checks.htm&release=264.0.0&type=5)**  
    In Spring '27, Omnistudio further enhances record access checks for Omniscript PDF Actions by default. If your users already have the required access to parent records, no other action is needed. We recommend that you apply this change in Winter '27. To apply this change in Winter '27, turn on the RuntimeSecurityUpdates flag.
- **[Security Updates for OmniAnalytics Tracking in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnistudio_tracking_https_managed_package.htm&release=264.0.0&type=5)**  
    If you've configured external tracking in OmniAnalytics that sends events to third-party analytics tools, then starting in Spring '27, Omnistudio for Managed Packages supports only HTTPS script URLs for tracking by default. Make sure that you use only secure HTTPS script URLs from your third-party analytics vendor in OmniAnalytics external tracking configurations. We recommend that you apply this change in Winter '27. To apply this change in Winter '27, turn on the RuntimeEnhancedSecurity flag.
- **[Control Which Objects Guest and Community Users Can Query in Omnistudio](https://help.salesforce.com/s/articleView?id=release-notes.rn_flexcard_datasource_allowlist.htm&release=264.0.0&type=5)**  
    Protect your org data by specifying which objects Experience Cloud guest users and authenticated community or portal users can query through Omnistudio. Omnistudio now blocks SOQL queries and SOSL searches that an external user's browser sends through the HandleData() and HandleDataCards() methods unless every object in the query is on an allowlist that you maintain. Allowed queries run in user mode, so the user's object permissions, field-level security, and sharing rules apply.
- **[Simplify Omnistudio Component Deployments with Clean Metadata](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnistudio_clean_metadata_deployment.htm&release=264.0.0&type=5)**  
    Use Clean Metadata Deployment to manage and deploy Omnistudio components with the same tools and processes you already use for standard Salesforce metadata. Deploy them by using Salesforce CLI, change sets, and first-generation (1GP) and second-generation (2GP) packages in the same pipeline as your Lightning web components, flows, Apex classes, and similar metadata. Each component exposes a single version, dependencies are detected automatically, and source files use clean, version-agnostic names. Previously, deploying Omnistudio components required extra steps to work around the limitations of the old metadata.
- **[Reuse Autolaunched Flow Logic Across Your Flexcards (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnistudio_flexcard_autolaunched_flow.htm&release=264.0.0&type=5)**  
    Set an active autolaunched flow as a Flexcard data source or invoke a flow directly from a Flexcard action. Reuse existing autolaunched flow logic across your Flexcards to keep business logic centralized. The autolaunched flow data source is available in the Omnistudio standard designer.
- **[Run Flexcards and Omniscripts Offline on Mobile Devices](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnistudio_flexcard_omniscript_offline_mobile.htm&release=264.0.0&type=5)**  
    Keep field work moving in areas with poor or no connectivity. Your mobile users can open, complete, and submit Flexcards and Omniscripts entirely offline, without waiting on live server calls or timing out in remote locations. Data operations, input validations, and calculations run on the device. Completed actions queue locally and sync to Salesforce in sequence after a connection returns.
- **[Omnistudio Minor Releases](https://help.salesforce.com/s/articleView?id=release-notes.rn_omnistudio_updates_minor_releases.htm&release=264.0.0&type=5)**  
    Find out about bug fixes, minor updates, and known issues about Omnistudio made after Summer '26 and before Winter '27.
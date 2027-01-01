---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48c0bdd2299d75a2f54e3221dc298261c9ad859678ea62a2e55345c4b19efae8
title: Overview of New and Enhanced Features in Spring '23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_overview_of_new_and_enhanced_features_in_spring_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_overview_of_new_and_enhanced_features_in_spring_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2168c4234536db51ca32377c283ec8ff6ae8250189bb59ae7029cd1716d7be6f
description: This section provides a summary of new features and enhancements in the Spring '23 release of Document Generation.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Overview of New and Enhanced Features in Spring '23

This section provides a summary of new features and enhancements in the Spring '23 release of Document Generation.

- **[Maintain the Consistency and Resilience of Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_throttling_for_server-side_document_generation.htm&release=264.0.0&type=5)**  
    Use throttling to manage the incoming server-side document generation requests. Throttling also prevents degradation of the document generation service due to the high volume of requests during certain hours. You must be on Spring ‘23 Document Generation release.
- **[Upgrade to OAuth 2.0 Required to Manage DocuSign Integration](https://help.salesforce.com/s/articleView?id=ind.v_contracts_upgrade_to_oauth20_for_docusign_integration_in_doc_gen_cme_hins_pss.htm&release=264.0.0&type=5)**  
    DocuSign has deprecated OAuth 1.0 authentication for the more secure OAuth 2.0. Industries Managed Package License users on Winter '23, released on January 10, 2023 (240.11) or later, must configure authentication provider credentials and add named credentials for DocuSign OAuth 2.0 by March 2024 to allow Document Generation to continue using DocuSign in Insurance, Communications, Media, and Energy and Public Sector managed packages.
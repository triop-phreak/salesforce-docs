---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01d17ba84d9f9991e1a7d2f9269f17e91e10bbb76989d84aa9b73683daf824e8
title: Add Salesforce Contracts Licenses and Install Omnistudio Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_add_salesforce_contracts_licenses_and_install_omnistudio_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_add_salesforce_contracts_licenses_and_install_omnistudio_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6bf05a57889349bcfd90986100369a29e2bdaeea6ea1a7d54ced6f13da9d134
description: Add the required Salesforce Contracts licenses to your org. If your implementation uses Omniscript-driven state transitions, Omnistudio document generation, or Data Mapper integrations, also install the Omnistudio package.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Add Salesforce Contracts Licenses and Install Omnistudio Package

Add the required Salesforce Contracts licenses to your org. If your implementation uses Omniscript-driven state transitions, Omnistudio document generation, or Data Mapper integrations, also install the Omnistudio package.

Salesforce Contracts uses Omnistudio for guided Omniscript actions during contract state transitions, client-side document generation, and Data Mapper field mapping. If your org already includes Omnistudio or you don't use these features, skip the Omnistudio installation steps.

## What Omnistudio Adds

Document generation

Use the Omnistudio template designer for client-side generation, Integration Procedure-driven templates, and advanced token support beyond what Design Document Templates offers natively.

State model Omniscript actions

Build guided interactions, such as approval wizards or signature flows, that trigger during contract state transitions.

Data Mapper integrations

Use Data Mappers as an alternative to Context Service for mapping fields during contract creation and updates.

## Steps

- Get the relevant Salesforce Contracts licenses added to your org by a Salesforce Administrator. For details about the applicable Salesforce Contracts licenses, refer to [Salesforce Contracts Licenses](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_salesforce_contracts_licenses.htm&release=264.0.0&type=5 "Salesforce Contracts requires specific add-on licenses and permission sets to grant users the appropriate level of access.").
- \[Optional\] [Prepare to Install the Omnistudio Package](https://help.salesforce.com/s/articleView?id=xcloud.os_prepare_to_install_the_omnistudio_package.htm&type=5&language=en_US).
- \[Optional\] [Install or Upgrade the Omnistudio Package](https://help.salesforce.com/s/articleView?id=xcloud.os_install_or_upgrade_the_omnistudio_package.htm&type=5&language=en_US).
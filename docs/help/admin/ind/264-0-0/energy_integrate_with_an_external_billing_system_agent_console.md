---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e57afb60c9948a354d563d7e1786ef58c452504152ab253455b9e9e77e1fa8f
title: Integrate Agent Console with an External Billing System
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_integrate_with_an_external_billing_system_agent_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_integrate_with_an_external_billing_system_agent_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38a1f6e9b7d01cf789f5f5958f9624efd134dd0924023eedd38ef36397ad16b0
description: Connect Agent Console to your external billing system so that agents can view payment details, bills, and usage metrics stored in that system. Agent Console actions such as Start Service, Stop Service, and Transfer Service require this integration.
products:
  - Energy and Utilities
release: "264"
---
# Integrate Agent Console with an External Billing System

Connect Agent Console to your external billing system so that agents can view payment details, bills, and usage metrics stored in that system. Agent Console actions such as Start Service, Stop Service, and Transfer Service require this integration.

1. Host an API suite for your billing system in any third-party system.
    
    If you use MuleSoft, see [Set Up MuleSoft for Integration](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_mulesoft_integration.htm&type=5&language=en_US).
2. Create a named credential that stores the connection details of your external billing system.
    
    To create the named credential with an API, see [Tooling API Developer Guide: NamedCredential](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_namedcredential.htm) or [Metadata API Developer Guide: NamedCredential](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_namedcredential.htm).
3. Create an Apex-defined integration definition, and select the **eucommon.EUIntegrationHandler** Apex class.
    
    For the steps to create an integration definition, see [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US).
4. Replace the default named credential, **EU\_Named\_Credential**, with the named credential that you created.
    
    \[SME: where the admin replaces the value\]
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c7b61ad4d268dfdc6676be397970b65a312af566fa07fcbb26b456ebf9c6a50
title: Secure Your Flow Connectors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-secure-your-flow-connectors.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-secure-your-flow-connectors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a233a55d4d0aeb046a48df2eeabb842a74c0665930f2e47d849a8a86e9a7bb53
products:
  - AppExchange
---

# Secure Your Flow Connectors

Custom Flow connectors run in subscriber orgs and must pass the AgentExchange Security Review. This guide helps you write secure DataWeave code that protects customer data and passes review on the first submission. Apply these guidelines to the DataWeave code in your connector's JAR. Before you submit the package for Security Review, run the Salesforce Code Analyzer (SFCA) Custom rules against it. The Custom rules detect security-related issues automatically.


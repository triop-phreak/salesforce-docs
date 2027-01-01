---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d657e9759c85d09c4fef20075de32e316edc519c68f4c423452a2d90c21918b2
title: Customization (Retired)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/code-analyzer/salesforce-code-analyzer/guides/v3x/custom-configuration/custom-config.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/custom-config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25449c49d4797177ee94af30bffa2c424e4f65d717b378dcecb4500739216c53
products:
  - Salesforce Platform
---
# Customization (Retired)

Create your own custom rules to highlight issues specific to your codebase as rule violations when you scan your code. Why? When your codebase has specific and repetitive coding issues that you want to address, you can use the built-in rules of Salesforce Code Analyzer to find these rule violations. But sometimes the problems exist only in the context of your codebase—and sometimes Code Analyzer’s built-in rules won’t catch them—so you need your own custom rules.

You can author your own custom PMD or ESLint rules. Because PMD and ESLint custom rules work differently, Code Analyzer deals with each in distinct ways.

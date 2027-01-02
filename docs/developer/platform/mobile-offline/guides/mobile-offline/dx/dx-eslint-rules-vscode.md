---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d9d1b8c90c8d6e7cc5e4b89d5b75909d30f6be0f4facb2847ab0540927dc350
title: Use ESLint Rules in Visual Studio Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/dx/dx-eslint-rules-vscode.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/dx-eslint-rules-vscode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae2123ec03741addac48e1453c96c172d19d55bd3b9a865d8780d58e9a05f455
products:
  - Mobile App
---

# Use ESLint Rules in Visual Studio Code

The ESLint rules for warnings against Lightning web components are displayed in Visual Studio (VS) Code where your code violates them. The rules map to distortions that affect your code. The popup for a rule violation includes a link to documentation for the rule.

**note:** Salesforce recommends using Visual Studio Code with the [Salesforce Extensions for Visual Studio Code](https://developer.salesforce.com/tools/vscode) to develop offline Lightning web components.

The ESLint rules are documented in the [ESLint Plugin LWC Mobile GitHub repository.](https://github.com/salesforce/eslint-plugin-lwc-mobile/tree/main/src/rules)

- [Apex usage rules](https://github.com/salesforce/eslint-plugin-lwc-mobile/tree/main/src/rules/apex)
- [Offline GraphQL rules](https://github.com/salesforce/eslint-plugin-lwc-mobile/tree/main/src/rules/graphql)

Here you can see the popup for a lint rule violation.

![ESlint rule](https://developer.salesforce.com/media/mobile-offline/dx_eslint_rule_use.png)

This popup shows a lint warning, not an error.

For more information on how to use Apex and GraphQL while mobile and offline, see [Use Apex While Mobile and Offline ](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/apex.htm) and [Use GraphQL While Mobile and Offline](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_graphql.htm) in the _Mobile and Offline Developer Guide_.

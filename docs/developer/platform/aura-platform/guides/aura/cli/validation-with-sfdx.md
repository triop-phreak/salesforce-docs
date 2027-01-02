---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3844d752fa2fd59bf7ae58a4d47d8cf74f2bba079739af0f1893d81efc67d01
title: Validation During Development Using ESLint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/cli/validation-with-sfdx.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/validation-with-sfdx.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b15a0c954de7c2a508093cb1bfa67507687392c3218d56c8de040d25a909c17c
products:
  - Salesforce Platform
---

# Validation During Development Using ESLint

Use ESLint to scan and improve your code during development. A linting tool doesn’t just help you avoid Lightning Locker conflicts and anti-patterns. It’s a terrific practice for improving your code quality and consistency, and to uncover subtle bugs before you commit them to your codebase.

Validations using ESLint are done separately from saving your code to Salesforce. The results are informational only.

Salesforce DX used to include a `force:lightning:lint` command but the command was removed in February 2022. Instead, we recommend the Aura plugin for ESLint for linting.

To install the Aura plugin for ESLint, see [this GitHub repo](https://github.com/forcedotcom/eslint-plugin-aura).

Validations performed using the Aura plugin for ESLint are different from validations performed at save time in the following important ways.

- ESLint uses many more rules to analyze your component code. Save-time validations prevent you from making the most fundamental mistakes only. Validation with ESLint errs on the side of giving you more information.
- Validation via ESLint ignores the API version of your components. Save-time validations are performed only for components set to API 41.0 and later.

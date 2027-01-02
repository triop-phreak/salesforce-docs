---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44947ad68415f9c3b9b0d55fcec4ae6444f2a09dfdbc3549c3c5137cb5601913
title: Validations for Aura Component Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/cli/validation.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/validation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b08b5697fb369dbb1063941d8d8b2804ad8a6f0a100f4bc1b5b52bbabb0fdae
products:
  - Salesforce Platform
---

# Validations for Aura Component Code

Validate your Aura component code to ensure compatibility with Aura component APIs, best practices, and avoidance of anti-patterns. There are several ways to validate your code. Minimal save-time validations catch the most significant issues only, while Salesforce DX tools provide more comprehensive static code analysis.

- **[Validation When You Save Code Changes](https://developer.salesforce.com/docs/platform/aura-platform/guide/validation-on-save.md)**


    Aura component JavaScript code is validated when you save it. Validation ensures that your components are written using best practices and avoid common pitfalls that can make them incompatible with Lightning Locker. Validation happens automatically when you save Aura component resources in the Developer Console, in your favorite IDE, and via API.

- **[Validation During Development Using ESLint](https://developer.salesforce.com/docs/platform/aura-platform/guide/validation-with-sfdx.md)**


    Use ESLint to scan and improve your code during development. A linting tool doesn’t just help you avoid Lightning Locker conflicts and anti-patterns. It’s a terrific practice for improving your code quality and consistency, and to uncover subtle bugs before you commit them to your codebase.

- **[Aura Component Validation Rules](https://developer.salesforce.com/docs/platform/aura-platform/guide/cli-rules.md)**


    Rules built into Aura component code validations cover restrictions under Lightning Locker, correct use of Lightning APIs, and a number of best practices for writing Aura component code. Each rule, when triggered by your code, points to an area where your code might have an issue.

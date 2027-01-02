---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc198834c4fdd8652022aac7211eb4ab07c054fbb1025a2657780652f13d15c0
title: Document Your Apex Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/doc/apex-doc-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-doc-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d39575b30c2ed727ac00def50e6800543033d04664b8b60fbedd91837ce4b73
products:
  - Salesforce Platform
---

# Document Your Apex Code

ApexDoc is a standardized comment format that makes it easier for humans, documentation generators, and AI agents to understand your codebase. We recommend using ApexDoc comments to facilitate code collaboration and increase long-term code maintainability. Based on the JavaDoc standard, ApexDoc provides specifications, such as specialized tags and guidelines, that are tailored to Apex and the Salesforce ecosystem.

**note:** The [Apex Symbol API (beta)](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-apex-symbols.html) returns ApexDoc comments for global classes, methods, fields, and properties in installed managed packages only when they’re compiled at version 69.0 or later. ApexDoc comments aren’t included for packaged global identifiers compiled at version 68.0 and earlier.

- **[ApexDoc Comment Structure and Tags](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-doc-format.md)**


    To promote consistency and parsability, ApexDoc comments have a defined structure and syntax. Each ApexDoc comment consists of a main description and a set of block and inline tags that provide information about the documented code element.

- **[Document Apex Constructs and Features](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-doc-constructs.md)**


    Apex has unique constructs and platform-specific features that require particular attention in documentation. Use these guidelines to document these elements with ApexDoc.

- **[ApexDoc Examples](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-doc-examples.md)**


    See practical examples of ApexDoc comments applied to various Apex constructs.

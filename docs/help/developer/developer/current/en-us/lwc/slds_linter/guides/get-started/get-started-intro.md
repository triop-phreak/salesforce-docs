---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3f8175cffac55c4f6a70fa65106f60049a1d8308b59257953168aba3a49e426
title: Get Started with SLDS Linter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/slds_linter/guides/get-started/get-started-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/slds-linter/guide/get-started-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83825c03e3ce7d6f96fb70e3239c7001720c06c9706f0bdfd848585a25f44f1a
products:
  - Salesforce Platform
---
# Get Started with SLDS Linter

Linting involves analyzing your code ‌and highlighting issues in it. To get started linting your code with SLDS Linter, follow this developer workflow and choose resources that match your learning style.

## 1. Discover

SLDS Linter is an installable npm package that analyzes your code against Salesforce Lightning Design System 2 (SLDS 2) rules. SLDS Linter rules are also integrated into Salesforce Code Analyzer. SLDS Linter offers suggestions to better align your code with SLDS 2 guidelines and make it more future-proof. SLDS Linter can also apply the suggestions in bulk across your repository and automatically fix your code.

Use SLDS Linter to find UI violations if you're working on SLDS 1, SLDS 2, or transitioning from SLDS 1 to SLDS 2. It supports:

- HTML and CSS files for Lightning Web Components
- Component (CMP) and CSS files for Aura components
- JSX, TSX, and CSS files for React apps (Beta)

**note:** SLDS Linter support for linting React component files is a beta service that is subject to the Beta Services Terms at [Agreements \- Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

While both SLDS Validator and SLDS Linter scan your code and offer suggestions for improvement, SLDS Linter provides these advantages.

- Set up easily and get started faster.
- Bulk-fix your code by using a single command.
- Scan your code against SLDS Linter rules using Salesforce Code Analyzer via the CLI or the VS code extension.
  See [Use SLDS Linter Rules with Salesforce Code Analyzer](https://developer.salesforce.com/docs/platform/slds-linter/use/use-work-with-code-analyzer.md).
- Uplift your code to the latest Salesforce design system, SLDS 2.

See [SLDS Linter on Salesforce Lightning Design System 2 website](https://www.lightningdesignsystem.com/2e1ef8501/p/012d73-slds-linter).

## 2. Setup

Before you can scan your code, read [Set Up SLDS Linter](https://developer.salesforce.com/docs/platform/slds-linter/guide/get-started-setup-linter.md) and install the tool.

## 3. Lint & Autofix

Scan your code with the complete set of rules, or use custom configuration files to enable or disable specific rules. Automatically fix the identified issues in the code.

- [Work With SLDS Linter: Scan Your Code](https://developer.salesforce.com/docs/platform/slds-linter/use/use-scan-code.md)
- [Work With SLDS Linter: Use With Custom Configuration Files](https://developer.salesforce.com/docs/platform/slds-linter/use/use-custom-config-files.md)
- [Work With SLDS Linter: Interpret Your Results](https://developer.salesforce.com/docs/platform/slds-linter/use/use-interpret-results.md)
- [Work With SLDS Linter: Autofix Your Code](https://developer.salesforce.com/docs/platform/slds-linter/use/use-autofix-code.md)
- [Reference: Commands](https://developer.salesforce.com/docs/platform/slds-linter/reference/reference-commands.md)
- [Reference: Rules](https://developer.salesforce.com/docs/platform/slds-linter/reference/reference-rules.md)

## 4. Get Support

To get help with SLDS Linter, read the information in these topics.

- [Get Support: Frequently Asked Questions](https://developer.salesforce.com/docs/platform/slds-linter/support/support-faq.md)
- [Get Support: Troubleshoot](https://developer.salesforce.com/docs/platform/slds-linter/support/support-troubleshoot.md)
- [Get Support: Create Bugs, Feedback, and Feature Requests](https://developer.salesforce.com/docs/platform/slds-linter/support/support-create-requests.md)

## 5. Keep Up with the Latest News

SLDS Linter releases new versions frequently. Read the [Release Notes](https://developer.salesforce.com/docs/platform/slds-linter/get-started/get-started-release-notes.md) to learn about recent updates.

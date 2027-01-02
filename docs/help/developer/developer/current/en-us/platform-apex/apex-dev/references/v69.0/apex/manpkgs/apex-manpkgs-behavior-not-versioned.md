---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8c482761b0c23d65e25f200a1ec176fbba2e672cda1d70b1dd096033f0f5110
title: Apex Code Items That Aren’t Versioned
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/manpkgs/apex-manpkgs-behavior-not-versioned.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-behavior-not-versioned.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76a820bae90ce96e16b21614ad196258fcd4292d50607dc38d79cc03da3f5755
products:
  - Salesforce Platform
---

# Apex Code Items That Aren’t Versioned

Some Apex items in managed packages can’t be versioned. The changes that you make to these items are reflected across all package versions. Additionally, there are limitations to the changes that you can make to some of these items when they are used in Apex code in managed packages.

As a package developer, you can add or remove these items from Apex in manage packages.

- `@Future`
- `@IsTest`
- `with sharing`
- `without sharing`
- `transient`

You can make limited changes to these Apex items in managed packages.

- `private`—can be changed to `global`
- `protected`—can be changed to `global`
- `public`—can be changed to `global`
- `abstract`—can be changed to `virtual` but can’t be removed
- `final`—can be removed but can’t be added

You can’t remove or change these Apex items in managed packages.

- `global`
- `virtual`

You can add the `webservice` keyword, but once it has been added, it can’t be removed.

**note:** You can’t deprecate `webservice` methods or variables in managed package code.

If a package upgrade includes an explicit global constructor for a released global class that previously only had an implicit constructor, then the new, explicit constructor will be called from the subscriber. Also, you can’t reduce the access modifier on the default constructor on a released global class in a package. See [Best Practices for Using Global Apex in Managed Packages](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-global-best-practices.md).

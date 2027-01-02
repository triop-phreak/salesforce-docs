---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2418620f645b9a905bf558cb709cb265eafd43365a1031673fdbd3b4574694f4
title: Apex Code Versions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-version-settings-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-version-settings-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bb2f5d0834f75a00a558f991b8404bac5500c072083bab7c6879e0caffceda4
products:
  - Salesforce Platform
---

# Apex Code Versions

To aid backwards-compatibility, classes and triggers are stored with the version settings for a specific Salesforce API version.

If an Apex class or trigger references components, such as a custom object, in installed managed packages, the version settings for each managed package referenced by the class are saved too. This ensures that as Apex, the API, and the components in managed packages evolve in subsequent released versions, a class or trigger is still bound to versions with specific, known behavior.

Setting a version for an installed package determines the exposed interface of any Apex code in the installed package. This allows you to continue to reference Apex that may be deprecated in the latest version of an installed package, if you installed a version of the package before the code was deprecated.

Typically, you reference the latest Salesforce API version and each installed package version. If you save an Apex class or trigger without specifying the Salesforce API version, the class or trigger is associated with the latest installed version by default. If you save or redeploy an Apex class or trigger that references a managed package without specifying a version of the managed package, the class or trigger is associated with the latest installed version of the managed package by default.

## Versioning of Apex Classes and Methods

When classes and methods are added to the Apex language, those classes and methods are available to all API versions your Apex code is saved with, regardless of the API version (Salesforce release) they were introduced in. For example, if a method was added in API version 33.0, you can use this method in a custom class saved with API version 33.0 or another class saved with API version 25.0.

There is one exception to this rule. The classes and methods of the [`ConnectApi`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm) namespace are supported only in the API versions specified in the documentation. For example, if a class or method is introduced in API version 33.0, it is not available in earlier versions. For more information, see [ConnectApi Versioning and Equality Checking](https://developer.salesforce.com/docs/platform/apex-dev/references/connectapi/apex-connectapi-versioning.md#connectapi-versioning-and-equality-checking).

Keep these guidelines in mind regarding API version usage:

- Salesforce strongly recommends that you use the latest available API version.
- If you can't upgrade to the latest version yet, use API versions released in the past three years, for improved performance, security, and compatibility.
- To reduce complexity, consolidate your Apex codebase to use the minimal number of API versions, ideally, just one API version.

For a non-exhaustive list of major Apex behavior changes across API versions, organized by version number, see [Apex Versioned Behavior Changes](https://developer.salesforce.com/docs/platform/apex-dev/references/appendices/versioned-behavior-changes.md).

This section includes the following topics.

- **[Setting the Salesforce API Version for Classes and Triggers](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-version-settings-api.md)**

- **[Setting Package Versions for Apex Classes and Triggers](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-version-settings-packages.md)**


    As a managed package subscriber, you can specify which package version that your managed Apex classes and triggers use.

- **[Apex Code Version Retirement](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-version-retirement.md)**


    Salesforce ends support for Apex API versions in stages, so you have time to update or remove Apex code that is no longer supported. Learn how Apex API version retirement works and what happens to code that uses a retired version.

**See Also**

- [Use Apex Referenced by Managed Packages](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-subscriber-intro.md)

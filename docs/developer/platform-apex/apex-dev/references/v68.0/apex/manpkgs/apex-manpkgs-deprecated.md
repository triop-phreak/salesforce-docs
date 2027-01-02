---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80aa7a8a08f29166bf46a8648f41217eb527f849f9b008e629a03df880b37865
title: Deprecate Managed Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/manpkgs/apex-manpkgs-deprecated.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-deprecated.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 058a65bca0ef33511ec4bf7030b1fbb07beafb4befabbfaa249143e7073c4473
products:
  - Salesforce Platform
---

# Deprecate Managed Apex

Use the `@Deprecated` annotation to specify Apex identifiers that can subscribers can no longer reference in subsequent releases of the managed package. Deprecation is useful when you’re refactoring code in managed packages as the requirements evolve.

Apex identifiers include methods, classes, exceptions, enums, interfaces, and variables. After you upload another package version as Managed — Released, new subscribers that install the latest package version can’t see the deprecated identifiers. However, the identifiers still function for existing subscribers and API integrations. As the package developer, you can still reference deprecated identifiers internally.

**note:** You can’t use the `@Deprecated` annotation in Apex classes or triggers in unmanaged packages.

You can use Managed — Beta package versions for evaluation and feedback with a pilot set of users in different Salesforce orgs. If you deprecate an Apex identifier, and then upload a version of the package as Managed — Beta, subscribers that install the package version still see the deprecated identifier in that package version. If the package developer then uploads a Managed — Released package version, subscribers will no longer see the deprecated identifier in the package version after they install it.

**See Also**

- [Best Practices for Using Global Apex in Managed Packages](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-global-best-practices.md)

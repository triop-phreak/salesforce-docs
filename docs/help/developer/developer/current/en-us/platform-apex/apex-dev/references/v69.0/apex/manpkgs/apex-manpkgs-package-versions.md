---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ad80680183fe28ccaf2b923f096155d8efb046e9013bf3e185a92ed24d5feed
title: Apex Versioning in Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/manpkgs/apex-manpkgs-package-versions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-package-versions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a59228724ff594dc2d17c75ab6fdb8314688d60b5770f56032d8a5aa150304b
products:
  - Salesforce Platform
---

# Apex Versioning in Managed Packages

A managed package component can exhibit different behavior in different package versions. By versioning managed Apex, you can add and refine components in the managed package, while maintaining backwards compatibility for existing subscribers.

A package version is a number that identifies the set of components uploaded in a package. The version number has the format, using placeholder values, _majorNumber.minorNumber.patchNumber_ (for example, 2.1.3). The major and minor numbers increase to a chosen value during every major release. The _patchNumber_ value is generated and updated only for a patch release.

Unmanaged packages aren’t upgradeable, so each package version is simply a set of components for distribution. A package version has more significance for managed packages. With managed packages, you can specify different component behavior based on the package version. This practice allows you to evolve the components in your managed package without breaking existing subscriber integrations.

When an existing subscriber installs a new package version, there’s still only one instance of each component in the package. However, the components can emulate older versions. For example, a subscriber can use a managed package that contains an Apex class. If the publisher decides to deprecate a method in the Apex class and release a new package version, the subscriber still sees only one instance of the Apex class after installing the new version. However, this Apex class can still emulate the previous version for any code that references the deprecated method in the older version.

**See Also**

- [Version Apex Code Behavior](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-behavior.md)
- [Apex Code Items That Aren’t Versioned](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-behavior-not-versioned.md)
- [Deprecate Managed Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-deprecated.md)
- [Testing Versioned Behavior in Apex Code](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-behavior-testing.md)
- [Set Package Versions for Apex Classes and Triggers (for package subscribers)](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-subscriber-version.md)

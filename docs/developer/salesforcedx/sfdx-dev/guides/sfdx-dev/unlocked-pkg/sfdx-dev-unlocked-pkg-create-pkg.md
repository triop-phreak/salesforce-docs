---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e25cf77852a1c8ad7c8d6fb0c663afe590099d18a3e47b1321a07274275283b
title: Develop Unlocked Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-create-pkg.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-create-pkg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80045b137cd4f164ba5b72f304b43ac7e1c9f3fe9877a3d38fceed4dce853eed
products:
  - Salesforce Platform
---

# Develop Unlocked Packages

A package is a top-level container that holds important details about the app or package: the package name, description, and associated namespace.

You supply the package details in the package descriptor section of your sfdx-project.json project configuration file.

- **[Create and Update an Unlocked Package](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-create-pkg-base.md)**


    When you’re ready to test or share your package, use the `sf package create` command to create a package.

- **[Create New Versions of an Unlocked Package](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-create-pkg-ver.md)**


    A package version is a fixed snapshot of the package contents and related metadata. The package version lets you manage changes and track what’s different each time you release or deploy a specific set of changes.

- **[Guidance for Package Version Numbering](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/dev2gp-version-guidance.md)**


    Use package versions to evolve your managed package, and release subsequent package versions without breaking existing package users. Every package version is a fixed snapshot of the package contents and related metadata.

- **[Code Coverage for Unlocked Packages](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-code-coverage.md)**


    Before you can promote and release an unlocked package, the Apex code must meet a minimum 75% code coverage requirement. You can install package versions that don't meet code coverage requirements only in scratch orgs and sandboxes.

- **[Considerations for Promoting Packages with Dependencies](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/dev2gp-considerations-pkg-dependency.md)**


    If your company is developing a package that has a package dependency, ask yourself these questions before promoting (releasing) a new package version.

- **[Release an Unlocked Package](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-create-pkg-ver-promote.md)**


    Each new package version is marked as beta when its created. As you develop your package, you may create several package versions before you create a version that is ready to be released and installed in production orgs.

- **[Update an Unlocked Package Version](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-create-pkg-ver-update.md)**


    You can update most properties of a package version from the command line. For example, you can change the package version name or description. One important exception is that you can’t change the release status.

- **[Hard-Deleted Components in Unlocked Packages](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-hard-deleted-components.md)**


    When these components are removed from an unlocked package, they're hard deleted from the target install org during the package upgrade.

- **[Delete an Unlocked Package or Package Version](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-package-deletion.md)**


    Use the `sf package version delete` and `sf package delete` to delete packages and package versions that you no longer need.

- **[View Package Details](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-view-pkg-details.md)**


    View the details of previously created packages and package versions from the command line.

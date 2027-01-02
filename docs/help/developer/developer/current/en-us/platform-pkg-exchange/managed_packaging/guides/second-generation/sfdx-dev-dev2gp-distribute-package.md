---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dd87f72a65400a619d823ec3d330159aaa8c46ca6e83c5f25d6456d84545d92
title: Prepare to Distribute Your Second-Generation Managed Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/sfdx-dev-dev2gp-distribute-package.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-distribute-package.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c84610da8638303d756ec570a3c95e48fb3034f4ae8e1cf4caf96bf64bff331
products:
  - AppExchange
---

# Prepare to Distribute Your Second-Generation Managed Package

Before you release a version of your second-generation managed package, ensure that you understand the code coverage requirements, release logistics, and how to publish your app on AgentExchange.

- **[Code Coverage for Second-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-code-coverage.md)**


    Before you can release and distribute a second-generation managed package version on AgentExchange, the Apex code must meet a minimum 75% code coverage requirement. And every Apex Trigger in a package needs test coverage.

- **[Package Installation Key for Second-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-config-installkey.md)**


    To ensure the security of the metadata in your second-generation managed package, you must specify an installation key when creating a package version. Package creators provide the key to authorized subscribers so they can install the package. Package installers provide the key during installation, whether installing the package from the CLI or from a browser. An installation key is the first step during installation. The key ensures that no package information, such as the name or components, is disclosed until the correct installation key is supplied.

- **[Release a Second-Generation Managed Package](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-create-pkg-ver-promote.md)**


    Each new second-generation managed package version is marked as beta when created. As you develop your package, you may create several package versions before you create a version that is ready to be released and distributed. Only released package versions can be listed on AgentExchange and installed in customer orgs.

- **[Share Release Notes and Post-Install Instructions for Second-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-release-note-urls.md)**


    Share details with your subscribers about what’s new and changed in a released second-generation managed package.

- **[Publishing Your App on AgentExchange](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-publish-appexchange.md)**


    If you’ve published a first-generation managed package, you’ll notice the process for publishing a second-generation managed package (managed 2GP) is different. After you link your Dev Hub org to the AgentExchange partner console, all your released managed 2GP package versions are visible in the partner console.

- **[Recommend a Specific Package Version to Your Subscribers](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-recommended-version.md)**


    You can choose to recommend that your subscribers upgrade to a specific, released version of your package.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 063f80eeaf9036bd84906f61a846960e8961162f542a4b0864b7edf6f17cd71f
title: Developing and Distributing Unmanaged Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/packaging-developing-unmanaged.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-developing-unmanaged.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d54ac99f01ad5980109432acfd95480672e8727c14b8d99378123613a4512535
products:
  - AppExchange
---

# Developing and Distributing Unmanaged Packages

Unmanaged packages can be used for distributing open-source projects to developers, or as a one-time drop of applications that require customization after installation.

After the components are installed from an unmanaged package, they can be edited in the org they’re installed in. The developer who creates and uploads an unmanaged package has no control over the installed components, and can't change or upgrade them.

As a best practice, install an unmanaged package only if the org used to upload the package still exists. If that org is deleted, you may not be able to install the unmanaged package.

Don’t use unmanaged packages for sandbox to production migration. Instead, use the Salesforce Extensions for Visual Studio Code or the Ant Migration Tool. If you’re using Enterprise, Unlimited, or Performance Edition, see [Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets.htm&type=5).

- **[Create and Upload an Unmanaged Package](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-uploading-unmanaged.md)**


    Use the following procedure to upload an unmanaged package through the UI. You can also upload a package using the Tooling API. For sample code and more details, see the PackageUploadRequest object in the Tooling API Developer Guide.

- **[Components Available in Unmanaged Packages](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-unmanaged-components.md)**


    Not all components can be packaged for distribution.

- **[Convert Unmanaged Packages to Managed](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/convert-to-managed-package.md)**

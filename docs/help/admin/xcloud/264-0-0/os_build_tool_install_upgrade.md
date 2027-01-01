---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32aed77c2ed980cf5d65d8c8b20517be2d8f457c334a7892c4bc0fcf32f74a9c
title: Install and Update the Omnistudio Build Tool (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_install_upgrade.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_install_upgrade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d7dc141b43adbb9182a4ec51456fb89b38a0f7bb2fa0f3c83a97064a10ac054
description: For the managed package runtime, install or update the Build Tool by installing Node.js or through the Node Package Manager (NPM). Downloads are available for each release.
products:
  - Omnistudio
release: "264"
---
# Install and Update the Omnistudio Build Tool (Managed Package)

For the managed package runtime, install or update the Build Tool by installing Node.js or through the Node Package Manager (NPM). Downloads are available for each release.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Install Node.js

[Download](https://nodejs.org/) and install Node.js.

The Build Tool requires Node.js version 10 or later.

To find your current version, use `node -v`.

## Install or Update the Build Tool through NPM

Install or update the the Build Tool package like any other Node package.

```
npm install --global vlocity
vlocity help
```

This command outputs a list of all available commands, confirming that the project has been installed or updated.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Don’t clone the build repository directly. If you cloned the Build project and the alias `vlocity` is still used as the cloned project, use this command in the cloned vlocity\_build folder to unlink it:

```
npm unlink .
```

To use the build project from its source, use this command in the cloned vlocity\_build folder:

```
npm link
npm install 
```

## Releases

Find all releases for this project in [the GitHub repository for Vlocity Build](https://github.com/vlocityinc/vlocity_build/releases).

Each release includes a binary for the supported operating systems:

- Linux
- MacOS
- Windows

To install an older version of the Build Tool, use this NPM command:

```
npm install --global vlocity@1.9.1
vlocity help
```
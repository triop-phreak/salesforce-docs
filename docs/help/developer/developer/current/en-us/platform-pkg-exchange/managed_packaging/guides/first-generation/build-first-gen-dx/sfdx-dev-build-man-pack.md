---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51f59c194731a4c3bf1de39abffaca79f160457f5550dd39b1911d47c01907aa
title: Build and Release Your App with Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/build-first-gen-dx/sfdx-dev-build-man-pack.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/sfdx-dev-build-man-pack.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3a67f3ca62af9d90565161ff9e95fc75d7488b6d9b3ac07596637dda7c8abe7
products:
  - AppExchange
---

# Build and Release Your App with Managed Packages

If you developed and tested your app, you’re well on your way to releasing it. Luckily, when it’s time to build and release an app as a managed package, you’ve got options. You can package an app you developed from scratch. If you’re experimenting, you can also build a sample app from Salesforce and emulate the release process.

## Before You Begin

Working with a package is an iterative process. You typically retrieve, convert, and deploy source multiple times as you create scratch orgs, test, and update the package components.

Chances are, you already have a namespace and package defined in your packaging org. If not, run this command to open the packaging org in your browser.

```nolang
sf org open --target-org me@my.org --path lightning/setup/Package/home
```

In the Salesforce UI, you can define a namespace and a package. Each packaging org can have a single managed package and one namespace.

**See Also**

- [Retrieve Source from an Existing Managed Package](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/Retrieve Source from an Existing Managed Packagehttps://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_retrieve_man_pack.htm)

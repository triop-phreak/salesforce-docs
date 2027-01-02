---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb31fa80ed5fa3466483eb8b8791283cc51509703abb64e8ba53dc045ba79436
title: Notifications for Package Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/packaging-notification.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-notification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb2a03933ff12aee52f5fa32b031d545d8c7f5c65485d244ffd6a18d36a3a8a5
products:
  - AppExchange
---

# Notifications for Package Errors

Accurately track failed package installations, upgrades, and uninstallations in subscriber orgs with the Notifications for Package Errors feature. Proactively address issues with managed and unmanaged packages and provide support to subscribers so that they can successfully install and upgrade your apps.

You can choose to send a notification to an email address in your org when a subscriber’s attempt to install, upgrade, or uninstall a packaged app fails. To enable this feature, contact your Salesforce representative.

Errors can happen with these package operations:

- Installation
- Upgrade
- Push upgrade
- Uninstallation

When an installation fails, an email is sent to the specified address with the following details:

- Reason for the failure
- Subscriber org information
- Metadata of the package that wasn’t installed properly
- Who attempted to install the package

This example email is for a package installation that failed because the base package wasn’t installed before the subscriber tried to install an extension.

```nolang
On Mon, Jul 13, 2022 at 11:51 AM, NO REPLY <no-reply@salesforce.com> wrote:
The install of your package failed. Here are the details:

Error Message: 00DD00000007uJp: VALIDATION_FAILED [DB 0710 DE1 Pkg1 1.2: A required package is missing: Package "DB 0710 DE1 Pkg1", Version 1.2 or later must be installed first.]
Date/Time of Occurrence = Mon Jul 13 18:51:20 GMT 2015

Subscriber Org Name = DB 071015 EE 1
Subscriber Org ID = 00DD00000007uJp
Subscriber Org Status = TRIAL
Subscriber Org Edition = Enterprise Edition

Package Name = DB 0710 DE2 Pkg1
Package ID = 033D000000060EE
Package Namespace = DB_0710_DE2
Package Type = MANAGED
Package Version Name = 1.2
Package Version Number = 1.2
Package Version Id = 04tD00000006QoF

Installer Name = Admin User
Installer Email Address = db@salesforce.com
```

- **[Set the Notification Email Address](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/packaging-notification-set.md)**


    Specify which address to email when a package installation, upgrade, or uninstallation fails.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dd9e74a7143fef19bef4db0397614f6a4ba3e0f2e7dbcefbdfc5802bce8c946
title: Install Unlocked Packages from a URL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-install-pkg-ui.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-install-pkg-ui.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac43bb795f5351aeeb7945ea8c02b0f1e91347f4fb6897264c876cd8d4004aea
products:
  - Salesforce Platform
---

# Install Unlocked Packages from a URL

Install unlocked packages from the CLI or from a browser, similar to how you install managed packages.

If you create packages from the CLI, you can derive an installation URL for the package by adding the subscriber package ID to your Dev Hub URL. You can use this URL to test different deployment or installation scenarios.

For example, if the package version has the subscriber package ID, 04tB00000009oZ3JBI, add the ID as the value of apvId.

https://_MyDomainName_.lightning.force.com/packagingSetupUI/ipLanding.app?apvId=04tB00000009oZ3JBI

Anyone with the URL and a valid login to a Salesforce org can install the package.

To install the package:

1.  In a browser, enter the installation URL.
2.  Enter your username and password for the Salesforce org in which you want to install the package, and then click **Login**.
3.  If the package is protected by an installation key, enter the installation key.
4.  For a default installation, click **Install**.

    A message describes the progress. You receive a confirmation message when the installation is complete.

**See Also**

- [_Salesforce Help:_ Determine Which Users Can Access a Package](https://help.salesforce.com/s/articleView?id=xcloud.pkg_subscriber_determine_access.htm&type=5)

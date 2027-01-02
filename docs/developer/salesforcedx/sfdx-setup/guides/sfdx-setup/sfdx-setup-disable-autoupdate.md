---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54f422d6a7275123dbcec1612baf11868b6f74be9ec23e8431a5008f68803355
title: Disable Automatic Update of the CLI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-disable-autoupdate.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-disable-autoupdate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6ac4f8eae4bbc1598d73cfb0dff12f7fe3c4448e3fcf6795f1b808d31151c51
products:
  - Salesforce Platform
---

# Disable Automatic Update of the CLI

When you run a command, Salesforce CLI checks to see if you have the latest version. If not, the CLI automatically updates itself. You can disable this automatic update with an environment variable.

To remain on the current version of the CLI and disable automatic updates, set the `SF_AUTOUPDATE_DISABLE` environment variable to `true`. How you set an environment variable is different for different operating systems. See the operating system vendor’s help for instructions on how to set environment variables.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4568d018e7c6ba3e41ace98951338b96ed3d741ab5547f9773bafb315c4af745
title: Post a Clean Room Package to Data 360 Collaboration Network
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/clean-rooms-implementation/guides/post-package/cr-post-clean-room-package.md
canonical_url: https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-post-clean-room-package.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14e2c2a088bda0b1cfd866c8ce23dd9094736324285b74dd4db274f747ad560c
products:
  - Data 360
---
# Post a Clean Room Package to Data 360 Collaboration Network

Package your clean room package as a data kit, and then as a second-generation managed package. Test the package, and submit it for Data 360 Collaboration Network (DCN) security assessment. Post the approved package to the DCN portal for distribution to clean room consumers.

This guide is for partners that build data kits for Data 360 Clean Rooms. The active work time is about 90 minutes. Org provisioning, Data 360 setup, package-version creation, testing, and security assessment add elapsed time.

**REQUIRED EDITIONS**

Available in: Enterprise Edition. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

| User Permissions Needed       |                                                             |
| ----------------------------- | ----------------------------------------------------------- |
| To post a clean room package: | System Administrator or Data Cloud Architect Permission Set |

## Process Overview

1. [Plan](https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/plan-your-collaboration-template/cr-plan-your-collaboration-template.md). Choose the collaboration template that your clean room offers.
2. [Set up environments](https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/set-up-your-environments/cr-set-up-your-environments.md). Get the orgs that you use to build, package, and test.
3. [Set up developer tooling](https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/set-up-developer-tooling/cr-set-up-developer-tooling.md). Register a namespace, turn on Dev Hub, and install Salesforce CLI.
4. [Build your data kit](https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/build-your-data-kit-in-the-builder-org/cr-build-your-data-kit-in-the-builder-org.md). Configure the clean room package and add it to a data kit.
5. [Create the managed package](https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/create-the-managed-package-for-the-data-kit/cr-create-the-managed-package-for-the-data-kit.md). Turn the data kit into an installable, versioned package.
6. [Test your data kit](https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/test-your-data-kit/cr-test-your-data-kit.md). Install the package version in a separate org and deploy it.
7. [Submit for Security Assessment](https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/submit-to-dcn-for-security-assessment/cr-submit-to-dcn-for-security-assessment.md). Send the tested version for DCN review.
8. [Post the approved package to DCN](https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/submit-to-dcn-for-security-assessment/cr-submit-to-dcn-for-security-assessment.md#post-the-approved-package). After approval, complete the DCN publication steps.
9. [Release updates](https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/release-updates-to-the-collaboration-package/cr-release-updates-to-the-collaboration-package.md). Create a version of the same package for each change.

## Before You Begin

Confirm that you have these items.

- A Salesforce admin who owns your development environments.
- Access to the DCN partner portal.
- A POSIX-compatible terminal, such as macOS Terminal, Linux Bash, Windows Subsystem for Linux, or Git Bash.
- Git, or another version-control system.
- The contact details of your D360 Ecosystem Team ([d360-partner-team@salesforce.com](mailto:d360-partner-team@salesforce.com)).

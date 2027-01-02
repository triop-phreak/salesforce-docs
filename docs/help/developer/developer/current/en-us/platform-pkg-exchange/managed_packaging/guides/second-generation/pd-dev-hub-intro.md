---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f2357037e0c7da9caa7adb93a59fd0d1ef309b41ad214646dde29a550b6efdc
title: Scratch Orgs and Package Development
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/pd-dev-hub-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/pd-dev-hub-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0ed69a53a6c290eeb620f19d813967520ac07ba2c3d1511b31b8438cfea948c
products:
  - AppExchange
---

# Scratch Orgs and Package Development

Scratch orgs are temporary Salesforce orgs intended for development and automation. They enable source-driven deployments of Salesforce code and metadata. A scratch org is fully configurable, allowing developers to emulate different Salesforce editions with various features and preferences.

| Availability                                                                             |
| ---------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                       |
| Available in: **Developer**, **Enterprise**, **Performance**, and **Unlimited** Editions |

You can use a scratch org to develop the app you want to package, and you can also create scratch orgs to test out your package. Scratch orgs also help with continuous integration (CI) processes to automate package development steps. For example, you could write a script that creates a package version, creates a scratch org, installs the package version into the scratch org, runs Apex tests, and emails the test results to the release manager.

## Enable Data Cloud for Scratch Orgs

To use Data Cloud components in scratch orgs or to add these components to a package, Data Cloud for Scratch Orgs must be enabled. Log a case with [Salesforce Partner Support](https://partners.salesforce.com/) and request that Data Cloud for Scratch Orgs be enabled on your Partner Business Org. Data Cloud for Scratch Orgs is only available to scratch orgs associated with the Dev Hub in your Partner Business Org.

- **[How Scratch Orgs Fit in the Package Development Workflow](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp-so-how-fit-pkg-dev.md)**


    Scratch orgs are an essential tool in both developing and testing the app you want to package. Scratch orgs also help with continuous integration (CI) processes to automate package development steps. For example, you could write a script that creates a package version, creates a scratch org, installs the package version into the scratch org, runs Apex tests, and emails the test results to the release manager.

- **[Scratch Org Definition Files vs Org Shape in Package Development](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp-so-orgshape-vs-def-file.md)**


    The scratch org definition file is used when you create scratch orgs, and also when you create new package versions. The scratch org definition file is a blueprint for your scratch org and defines the shape of the org you want for your package development work.

- **[When to Use Scratch Org Snapshots in Package Development](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp-so-when-use-snapshot.md)**


    If the managed 2GP or unlocked package that you’re building depends on one or more large packages, it can take a long time for the package version creation CLI command to complete. Let’s talk about why that occurs, and how scratch org snapshots can dramatically reduce how long it takes to create a new package version.

- **[Create a Package Version Based on a Scratch Org Snapshot](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp-so-pkg-snapshot.md)**


    If the dependent package your base package requires is stable, you can reduce the end-to-end package version creation time by creating a scratch org snapshot.

- **[Get Access to Scratch Orgs That Have Agentforce](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/pd-dev2gp-scratch-orgs-agentforce.md)**


    Agentforce is a set of tools to create and customize AI agents that are deeply and securely integrated with customers' data and apps. Agentforce brings together humans with agents to transform the way work gets done. Start your journey with Agentforce by testing it in a scratch org.

- **[Scratch Org Allocations for Salesforce Partners](https://developer.salesforce.com/docs/platform/pkg2-dev/first-generation/isv-partner-scratch-org-allocations.md)**


    To ensure optimal performance, Salesforce partners are allocated a set number of scratch orgs in their Partner Business Org (PBO). These allocations determine how many scratch orgs you can create daily, and how many can be active at a given point.

- **[Manage Scratch Orgs from the Dev Hub Org](https://developer.salesforce.com/docs/platform/pkg2-dev/sfdx-dev/scratch-orgs/sfdx-dev-scratch-orgs-view-lex.md)**


    You can view and delete your scratch orgs and their associated requests from the Dev Hub org.

- **[Supported Scratch Org Editions for Partners](https://developer.salesforce.com/docs/platform/pkg2-dev/first-generation/isv-partner-scratch-org-editions.md)**


    Create partner edition scratch orgs from a Dev Hub partner business org.

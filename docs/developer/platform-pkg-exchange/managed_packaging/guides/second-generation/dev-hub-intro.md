---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1e11f2f78d3fbc2ff8dcd5964926b729f641e20b0289ce1e44b9d974b5e88e1
title: Scratch Orgs and Package Development
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/dev-hub-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/dev-hub-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4744804fb27ddde0f6b13a159bb8f0860bb8946e4474f833c87b3242cc4efda0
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

- **[Get Access to Scratch Orgs That Have Agentforce](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/dev2gp-scratch-orgs-agentforce.md)**


    Agentforce is a set of tools to create and customize AI agents that are deeply and securely integrated with customers' data and apps. Agentforce brings together humans with agents to transform the way work gets done. Start your journey with Agentforce by testing it in a scratch org.

- **[Scratch Org Allocations for Salesforce Partners](https://developer.salesforce.com/docs/platform/pkg1-dev/first-generation/isv-partner-scratch-org-allocations.md)**


    To ensure optimal performance, Salesforce partners are allocated a set number of scratch orgs in their Partner Business Org (PBO). These allocations determine how many scratch orgs you can create daily, and how many can be active at a given point.

- **[Manage Scratch Orgs from the Dev Hub Org](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/sfdx-dev-scratch-orgs-view-lex.md)**


    You can view and delete your scratch orgs and their associated requests from the Dev Hub org.

- **[Supported Scratch Org Editions for Partners](https://developer.salesforce.com/docs/platform/pkg1-dev/first-generation/isv-partner-scratch-org-editions.md)**


    Create partner edition scratch orgs from a Dev Hub partner business org.

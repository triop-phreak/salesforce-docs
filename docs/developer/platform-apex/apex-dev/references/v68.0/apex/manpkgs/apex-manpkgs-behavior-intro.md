---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33e96c40f6642c6bd9502e4c5071e0bf07b262b653cacfda4b213e87ed11fda4
title: Apex in Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/manpkgs/apex-manpkgs-behavior-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-behavior-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 991baa56e81ceb8ed9142bbaafc99fbd7c39c2fec873f595923ca75c6a384936
products:
  - Salesforce Platform
---

# Apex in Managed Packages

Learn how to develop, distribute, and use managed Apex. Apex in managed packages can behave differently than Apex in unmanaged packages or Apex deployed directly to an org. Managed package developers and subscribers must understand these differences so that they can safely evolve their packages and integrations.

- **[Managed Package Types](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-dev.md)**


    Salesforce supports the creation and distribution of Apex through different types of packages. Understand the distinctions between package types, and recognize that Apex behavior can vary across them.

- **[Develop and Distribute Apex for Managed Packages](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-chapter.md)**


    As an independent software vendor (ISV) or Salesforce partner, you can distribute Apex code to customer orgs by using managed packages. For first-generation managed packages (1GP) and migrated second-generation managed packages (2GP), use versioning to evolve components of your managed package gracefully without breaking existing customer integrations. Understand how global Apex in managed packages behaves and learn how to develop global Apex in managed packages specifically for agents.

- **[Use Apex Referenced by Managed Packages](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-subscriber-intro.md)**


    Learn how to use managed Apex effectively as a managed package subscriber.

- **[Safely Upgrade Packages from Developer and Subscriber Perspectives](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-safe-upgrades.md)**


    Learn how to upgrade a managed package safely through this extended example. See the actions that package developers and subscribers can take to ensure a smooth transition and safeguard the backwards compatibility of existing integrations.

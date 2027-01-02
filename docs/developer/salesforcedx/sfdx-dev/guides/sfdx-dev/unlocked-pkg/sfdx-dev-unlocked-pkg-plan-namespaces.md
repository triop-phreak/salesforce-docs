---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8407fdc44a907fa0101525e425dda620394efcdc3f3e9ee66b4e3747a1538059
title: Understanding Namespaces
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/unlocked-pkg/sfdx-dev-unlocked-pkg-plan-namespaces.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-plan-namespaces.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c21051e963fc9889fc2eb62434df4706f9ab398ecbc91868bca9f0f680e50c3
products:
  - Salesforce Platform
---

# Understanding Namespaces

A namespace is a 1-15 character alphanumeric identifier that distinguishes your package and its contents from other packages in your org.

When you specify a package namespace, every component added to a package has the namespace prefixed to the component API name. Let’s say you have a custom object called Insurance_Agent with the API name,`Insurance_Agent__c`. If you add this component to a package associated with the Acme namespace, the API name becomes `Acme__Insurance_Agent__c`.

You can choose to create unlocked packages with or without a specific namespace. A namespace is assigned to a package at the time that it’s created and can’t be changed.

| Use No-Namespace Packages If                                                                                                                                                                                          | Use Namespace Packages If                                                                                                                                                                                                                    |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| You want to migrate metadata from your org’s monolith of unpackaged metadata to unlocked packagesCreating a no-namespace package gives you more control over how you organize and distribute parts of an application. | You’re new to packaging and you’re adopting packages in several stagesUsing a namespace prefix such as Acme\_\_ can help you identify what’s packaged and what’s still unpackaged metadata in your production orgs                           |
| You want to retain the API name of previously unpackaged metadata elements.                                                                                                                                           | You have more than one development team. A namespace can ensure your API names don’t collide with another team. In general, working with a single namespace is easier, and you can easily share code across packages that share a namespace. |

**important:** When creating a namespace, use something that’s useful and informative to users. However, don’t name a namespace after a person (for example, by using a person's name, nickname, or private information).

When you work with namespaces, keep these considerations in mind.

- You can develop more than one unlocked package with the same namespace but you can associate each package with only a single namespace.
- If you work with more than one namespace, we recommend that you set up one project for each namespace.
- If you have unlocked packages and managed packages in the same namespace, make sure to [enable debug logging at the namespace level](https://help.salesforce.com/s/articleView?id=xcloud.code_add_users_debug_log.htm) so that you can capture logs from Apex classes across packages.

- **[Create and Register Your Namespace](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-create-namespace.md)**


    With unlocked packages, you can share a single namespace with multiple packages. Since sharing of code is much easier if your package shares the same namespace, we recommend that if use namepaces, you use a single namespace for your namespaced unlocked packages.

- **[Avoid Namespace Collisions](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-pkg-namespace-collisions.md)**


    Namespaces impact the combination of package types you can install in an org.

- **[Namespace-Based Visibility for Apex Classes in Unlocked Packages](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-unlocked-namespace-visibility.md)**


    The `@namespaceAccessible` makes public Apex in a package available to other packages that use the same namespace. Without this annotation, Apex classes, methods, interfaces, and properties defined in an unlocked package aren’t accessible to the other packages with which they share a namespace. Apex that is declared global is always available across all namespaces, and needs no annotation.

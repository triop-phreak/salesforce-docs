---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fbd5e27854561ce1ac6017a221ce0ebf4d87809be3a99f2092fd31d777adf4d
title: Develop and Distribute Apex for Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/manpkgs/apex-manpkgs-chapter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-chapter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b9decc2705586f7f029deebe1f8d22dec265d9af5881b65303ea9bd541405d6
products:
  - Salesforce Platform
---

# Develop and Distribute Apex for Managed Packages

As an independent software vendor (ISV) or Salesforce partner, you can distribute Apex code to customer orgs by using managed packages. For first-generation managed packages (1GP) and migrated second-generation managed packages (2GP), use versioning to evolve components of your managed package gracefully without breaking existing customer integrations. Understand how global Apex in managed packages behaves and learn how to develop global Apex in managed packages specifically for agents.

As you develop managed Apex, keep these points in mind.

- The code contained in an Apex class, trigger, or Visualforce component that’s part of a managed package is obfuscated. You generally can’t view this code in an installing org. The only exceptions are methods declared as `global`. You can view global method signatures in an installing org. In addition, license management organization users with the View and Debug Managed Apex permission can view their packages’ obfuscated Apex classes when logged in to subscriber orgs via the Subscriber Support Console.
- 1GP managed packages each have a unique namespace. 2GP managed packages can have the same namespace as other 2GP managed packages. However, you can’t associate a single 2GP managed package with more than one namespace. The namespace is prepended to your class’s names, methods, variables, and so on, which helps prevent duplicate names in a subscriber’s org.
- You can use the [`@NamespaceAccessible`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-namespaceaccessible.md) annotation to make public Apex in a 2GP managed package available to other 2GP managed packages that use the same namespace.
- In a single transaction, you can reference only 10 unique namespaces. For example, suppose that you have an object that executes a class in a managed package when the object is updated. Then that class updates a second object, which in turn executes a different class in a different package. Even though the first package didn’t access the second package directly, the access occurs in the same transaction. It’s therefore included in the number of namespaces accessed in a single transaction.
- You can use the [`@Deprecated`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-deprecated.md) annotation to identify methods, classes, exceptions, enums, interfaces, and variables that can no longer be referenced in subsequent releases of the managed package in which they reside. This annotation is useful when you’re refactoring code in managed packages as the requirements evolve. See [Deprecate Apex in Managed Packages](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-deprecated.md).
- For 1GP and migrated 2GP managed packages, you can write test methods that change the package version context to a different package version by using the `System.runAs()` method. See [Testing Behavior in Package Versions](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-behavior-testing.md).
- You can’t add a method to a global interface or an abstract method to a global class after you upload that interface or class in a Managed - Released package version. If the class in the Managed - Released package is virtual, the method that you can add to it must also be virtual and must have an implementation. If the class in the Managed - Release package extends another class, you can’t remove the existing class’s contract. See [Best Practices for Using Global Apex in Managed Packages](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-global-best-practices.md).
- Salesforce blocks managed package session IDs from authenticating anonymous Apex via Tooling API or SOAP API. Managed packages can’t use [`UserInfo.getSessionId()`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_userinfo.htm#apex_System_UserInfo_getSessionId) to obtain a session ID and then use the session ID to execute anonymous Apex. This restriction applies to new managed packages with namespaces created in Summer ’26 and later. For existing managed packages with namespaces created in Spring ’26 and earlier, this restriction is enforced as a release update. The release update is available to package subscribers starting in Summer ’26 and is enforced in Summer ’27. See [Block Execute Anonymous from Managed Packages (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_block_exec_anon_ru.htm&type=5). Instead, we recommend that managed packages interact with subscriber org code through standard mechanisms, such as a shared `global` interface and [`Type.forName()`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_type.htm#apex_System_Type_forName).

**note:** If a `ConnectApi` class has a dependency on Chatter, the code can be compiled and installed in orgs that don’t have Chatter enabled. However, if Chatter isn’t enabled, the code throws an error at run time. See [Packaging `ConnectApi` Classes](https://developer.salesforce.com/docs/platform/apex-dev/references/connectapi/apex-connect-api-packaging.md).

- **[Apex Versioning in Managed Packages](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-package-versions.md)**


    A managed package component can exhibit different behavior in different package versions. By versioning managed Apex, you can add and refine components in the managed package, while maintaining backwards compatibility for existing subscribers.

- **[Version Apex Code Behavior](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-behavior.md)**


    Package developers can use conditional logic in Apex classes and triggers to exhibit different behavior for different versions. With this conditional logic, you can support existing behavior in classes and triggers in previous package versions while evolving the code.

- **[Apex Code Items That Aren’t Versioned](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-behavior-not-versioned.md)**


    Some Apex items in managed packages can’t be versioned. The changes that you make to these items are reflected across all package versions. Additionally, there are limitations to the changes that you can make to some of these items when they are used in Apex code in managed packages.

- **[Deprecate Managed Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-deprecated.md)**


    Use the `@Deprecated` annotation to specify Apex identifiers that can subscribers can no longer reference in subsequent releases of the managed package. Deprecation is useful when you’re refactoring code in managed packages as the requirements evolve.

- **[Testing Versioned Behavior in Apex Code](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-behavior-testing.md)**


    When you change the behavior in an Apex class or trigger for different package versions, it’s important to test that your code runs as expected in the different package versions. You can write test methods that change the package version context to a different package version by using the `System.runAs` method. You can only use `System.runAs` in a test method.

- **[Prevent Object and Field Name Collisions in Managed SOQL Queries](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-dynamic-soql.md)**


    As an independent software vendor (ISV) or managed package developer, prevent namespace shadowing conflicts in dynamic SOQL when a packaged custom object or field shares the same API name as a subscriber's custom object or field. Build a `Database.QueryOptions` object with `explicitNamespace` set to `true`, and pass it as a bind variable in the SOQL `SET OPTIONS` clause.

- **[Best Practices for Using Global Apex in Managed Packages](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-global-best-practices.md)**


    As an independent software vendor (ISV) developer, understand when and how to use `global` Apex in managed packages. Learn design patterns that maximize flexibility and comply with the strict manageability rules applied to `global` Apex after your managed package’s release. By following these best practices, you can improve the stability and maintainability of your API.

- **[Design Managed Apex for Agentforce](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-agent.md)**


    As an independent software vendor (ISV) developer, you can build custom agent actions using Apex and distribute them in managed packages. To ensure that subscriber admins can declaratively configure your Apex agent actions and that Agentforce can invoke the actions at run time, follow these requirements and recommendations.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05e4e0f19a7404141a3efbbb468a62d8e56cd11df179b18e1183201a649c8a8b
title: Apex API Version Retirement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-version-retirement.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-version-retirement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f6596f187bdb0a090e4fbcb8ddb2017f23478b5c4e00bf8c97a6f2e28c6bb68
products:
  - Salesforce Platform
---

# Apex API Version Retirement

Salesforce ends support for Apex API versions in stages, so you have time to update or remove Apex code that is no longer supported. Learn how Apex API version retirement works and what happens to code that uses a retired version.

## Apex API Retirement Phases

Every Apex API version is in one of these phases.

- **Supported** classes and triggers save, deploy, and run normally.
- **Deprecated** classes and triggers still compile, and Salesforce returns warnings about the upcoming retirement.
- **Retired** classes and triggers can't be saved, deployed, or loaded at run time.

**important:** The “Apex API Versions 9.0 through 19.0 Retirement” release update, introduced in Spring '27, puts versions 9.0 through 19.0 in the retired phase. Before you enable the update, these versions are in the deprecated stage. After you enable the update, the minimum API version for Apex in your org is version 20.0. Salesforce enforces this release update in Summer '28.

## Behavior of Retired Apex API Versions

To understand the behavior of retired Apex API versions, suppose that the “Apex API Versions 9.0 through 19.0 Retirement” release update is enabled in your org. Your org has these Apex classes.

This `LegacyHelper` class is saved at `apiVersion` 13.0 in `LegacyHelper.cls-meta.xml`. API version 13.0 is retired.



```apex
public with sharing class LegacyHelper {
    public static String staticValue = 'static';
    public String hello() {
        return 'Hello from LegacyHelper';
    }
}
```

This `RetiredVersionDemo` class is saved at `apiVersion` 66.0 in `RetiredVersionDemo.cls-meta.xml`. API version 66.0 is supported.



```apex
public with sharing class RetiredVersionDemo {

    public static void referenceUsed() {
        try {
            new LegacyHelper().hello();
        } catch (System.TypeException e) {
            Assert.areEqual(
                'Cannot load class LegacyHelper using retired API version 13.0',
                e.getMessage()
            );
        }
    }

    public static void referenceNeverUsed() {
        if (false) {
            new LegacyHelper().hello();
        }
    }

}
```

This table lists operations and their behavior when working with the example classes.
| Operation | Behavior | Example |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Save or deploy a class or trigger at a retired version. | Fails. | Attempts to deploy changes to `LegacyHelper` fail if the API version is <20.0. |
| Run a class or trigger at a retired version. | Fails when Apex loads the class or trigger. | Invoking `LegacyHelper` throws a `System.TypeException` error. |
| Compile code that references a class or trigger at a retired version. | Succeeds. | The `RetiredVersionDemo` class still compiles. |
| Run code that uses a reference to a class or trigger at a retired version. | Fails when the reference is used. Code that contains the reference but never calls it runs successfully. | `RetiredVersionDemo.referenceUsed()` encounters a `TypeException` error. `RetiredVersionDemo.referenceNeverUsed()` executes without an exception. |

**note:** Retirement affects the API version of the Apex class or trigger. It doesn't affect the package version of a managed package. An installed managed package can contain classes at a retired version.

## Error Messages Related to Apex API Retirement

Apex returns this compiler warning when code uses a deprecated API version: `Apex API version {XX.X} is scheduled for retirement. Update to the latest API version to avoid compile failures`.

Apex returns these error messages when code creates an instance of the class, accesses its static members, loads it with `Type.forName()`, or fires a trigger at a retired version.

| Operation | Message                                                               |
| --------- | --------------------------------------------------------------------- |
| Load      | `Cannot load {class/trigger} {name} using retired API version {XX.X}` |
| Save      | `Cannot save {class/trigger} {name} using retired API version {XX.X}` |

The run-time error is a `System.TypeException`, so you can catch it in a `try-catch` block. See [Catching Different Exception Types](https://developer.salesforce.com/docs/platform/apex-dev/references/debugging/apex-exception-types-catching.md).

## Prepare for Apex API Version Retirement

To prepare for Apex API version retirement, follow these steps.

1. Find the classes and triggers in your org that use deprecated and retired versions. You can use the Apex Classes or Apex Triggers pages in Setup, sorted by API Version. Alternatively, run SOQL queries against `ApexClass.ApiVersion` and `ApexTrigger.ApiVersion`, or search class and trigger `.cls-meta.xml` files for `<apiVersion>`.
2. Update each class and trigger to a supported API version, preferably the latest version, and run your Apex tests. For a summary of major Apex behavior changes across API versions, see [Apex Versioned Behavior Changes](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/versioned-behavior-changes.html).
3. Test deployments in a sandbox or Developer Edition org with the version retirement release update enabled.

For specific release timing and activation steps, see the version release update in Setup.

**See Also**

- [Setting the Salesforce API Version for Classes and Triggers](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-version-settings-api.md)
- [_Salesforce Help_: Release Updates](https://help.salesforce.com/s/articleView?id=xcloud.release_updates.htm&type=5)

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 281cf4c62518149333082b528e3c7c03ea6d9686f662c403e862bd831b40560d
title: Run Relevant Apex Tests in a Deployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/using/meta-deploy-run-relevant-tests.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-deploy-run-relevant-tests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 960b1aa311c9a01f9767c7922c045ce4613e21a59d6be5702685ecd695252dda
products:
  - Salesforce Platform
---

# Run Relevant Apex Tests in a Deployment

Use the RunRelevantTests test level to run only the Apex tests that are relevant to your deployment. Salesforce automatically identifies the relevant tests based on an analysis of the deployment payload and the payload dependencies.

## Why Use RunRelevantTests

Compared to the default `RunLocalTests` test level set for production deployments, using `RunRelevantTests` can significantly shorten deployment time. Whereas the `RunLocalTests` test level runs all Apex tests in the org except the ones that originate from installed managed and unlocked packages, `RunRelevantTests` runs only Apex tests relevant to the deployment payload. In orgs with extensive test suites, `RunLocalTests` causes long deployment times even for minor code changes. In contrast, with `RunRelevantTests`, the number of tests that are run are typically proportional to the volume of changes in the deployment, which can result in shorter deployment times.

Compared to the `RunSpecifiedTests` test level, where only a specified subset of Apex tests are run, `RunRelevantTests` requires less DevOps overhead. For `RunSpecifiedTests`, you must manually determine the tests that are applicable to the changes, which often requires custom DevOps tooling. In contrast, the `RunRelevantTests` test engine analyzes the deployment payload and automatically runs a subset of tests based on that analysis.

When you set the deployment test level to `RunRelevantTests`, you must still meet at least 75% test coverage for every class and trigger included in the deployment package. This coverage is computed for each class and trigger individually and is different from the overall coverage percentage. If your deployment package doesn’t meet code coverage requirements when `RunRelevantTests` is set, you can use test class annotations to augment your test suite. See the [Apply Test Class Overrides to RunRelevantTests](#apply-test-class-overrides-to-runrelevanttests) section.

## Set the Test Level to RunRelevantTests

To run relevant tests, set the `RunRelevantTests` test level on the `DeployOptions` object. Then pass `DeployOptions` as an argument to the `deploy()` call.



```apex
// Create the DeployOptions object.
DeployOptions deployOptions = new DeployOptions();

// Set the appropriate test level.
deployOptions.setTestLevel(TestLevel.RunRelevantTests);

// Call deploy() by passing the deployment options object as an argument.
AsyncResult asyncResult = metadatabinding.deploy(zipBytes,deployOptions);
```

You can [Deploy Metadata with Apex Testing Using REST](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-rest-deploy.md). Set the `RunRelevantTests` test level on the `deployOptions` object in the request body.

You can deploy metadata from a local project by using the Salesforce CLI. Set the `--test-level` flag on one of the [supported `project` commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_project_commands_unified.htm#cli_reference_project_deploy_start_unified) to `RunRelevantTests`.

## Apply Test Class Overrides to RunRelevantTests

For fine-grained control of the tests run with the `RunRelevantTests` level, you can use `@IsTest` annotations.

Add the `@IsTest(critical=true)` annotation to a test class so that it always runs during deployments, regardless of the classes or triggers in the deployment payload. Add the `@IsTest(testFor='...')` annotation to a test class so that its tests run whenever specified classes or triggers are new or changed in the deployment payload.

For implementation instructions, see [@IsTest(critical=true)](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_isTest.htm#isCriticalTrue) and [@IsTest(testFor='...')](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_isTest.htm#isTestFor) in the _Apex Developer Guide_.

## Relevant Test Selection Criteria

An Apex test class is considered relevant for a metadata deployment payload if one or more of these conditions applies.

- The test class has the `@IsTest(critical=true)` annotation.
- The test class has a `@IsTest(testFor='...')` annotation that specifies a new or changed Apex class or trigger.
- The test class is new or changed.
- The test class references a new or changed Apex class directly or indirectly through at most one intermediate class. If the test is separated from the new or changed class by two or more intermediate classes, it is not considered relevant.
- The test class references supported new or changed non-Apex components directly or indirectly through at most one intermediate component. These non-Apex components are supported:
  - `ApexComponent` (Visualforce components)
  - `ApexPage` (Visualforce pages)
  - Autolaunched flows
  - Big objects
  - Custom fields
  - Custom metadata types
  - Custom settings
  - Data model objects
  - External objects
  - `ExternalString` (custom labels)
- The test class or a class it references directly performs DML against an sObject with an active trigger and at least one of these conditions applies.
  - The trigger references a new or changed Apex class, such as a trigger handler class.
  - The sObject is new or changed.
- The test class or a class it references directly performs DML against an sObject with a new or changed record-triggered flow.
- The test class or a class it references directly performs DML against an sObject that has a new or changed validation rule.

**important:** Only test classes in the deployment org's namespace can be considered relevant. Test classes from unlocked or managed packages are never considered relevant.

### Non-Apex Metadata and DML Operations Examples

This table shows how `RunRelevantTests` selects tests when non-Apex components are new or modified or when DML operations are involved.

| New or Changed Component in Deployment Payload       | Dependency                                                 | Relevant Test                                                                           |
| ---------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `MyPage` (`ApexPage`)                                | `PageExporter` class references `MyPage`                   | `PageExporterTest` (references `PageExporter`)                                          |
| `ContactTriggerHandler` (Apex trigger handler class) | `ContactTrigger` references `ContactTriggerHandler`        | `ContactTriggerHandlerTest` (performs DML on `Contact`, which `ContactTrigger` handles) |
| `MyCustomObject__c` (custom object)                  | `MyCustomObjectTrigger` is defined for `MyCustomObject__c` | `MyCustomObjectTest` (performs DML on `MyCustomObject__c`)                              |
| `MyCustomField__c` (custom field)                    | `MyCustomObjectHandler` selects `MyCustomField__c` in SOQL | `MyCustomObjectHandlerTest` (references `MyCustomObjectHandler`)                        |
| `MyFlow_RT` (record-triggered flow)                  | `MyFlow_RT` is triggered for `MyCustomObject__c` records   | `MyCustomObjectTest` (performs DML on `MyCustomObject__c`)                              |
| `AccountValidationRule` (validation rule)            | `AccountWorker` class performs DML on `Account`            | `AccountWorkerTest` (references `AccountWorker`)                                        |

**See Also**

- [_Apex Developer Guide_: @IsTest Annotation](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-istest.html)

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5c33c09d429880e3fb4ff153c511b9cd3f4835f380a204c264b17dde1e66c09
title: Document Apex Constructs and Features
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/doc/apex-doc-constructs.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-doc-constructs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 959a8caae771ea8592ea7f9831707131807090c9d29c92e41d1d10af11ef0e8d
products:
  - Salesforce Platform
---

# Document Apex Constructs and Features

Apex has unique constructs and platform-specific features that require particular attention in documentation. Use these guidelines to document these elements with ApexDoc.

## Classes

When you document an [Apex class](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-understanding.md), provide a comprehensive overview of the class’s purpose, responsibilities, and key characteristics.

In the summary sentence, describe the class’s ‌overall purpose. After the summary sentence, explain the rationale for the class’s [sharing model](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-keywords-sharing.md) if it’s not obvious. For example, explain why the class uses `without sharing` for a specific privileged operation. We also recommend using tags such as `@author`, `@version`, `@since`, `@see,` and `@group`, which all provide valuable metadata.

Here’s an example ApexDoc comment for the `DataAggregationService` class.



```apex
/**
 * This service class handles critical data aggregation tasks.
 * It operates using 'without sharing' to ensure access to all necessary
 * records for calculation, irrespective of the running user's sharing rules.
 * Care must be taken when calling methods from this class.
 * @author Jane Doe
 * @since 0.1.0
 */
public without sharing class DataAggregationService {
    //...
}

```

## Interfaces

[Apex interfaces](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-interfaces.md) define a contract for what other classes can do without specifying how they do it. Focus your ApexDoc comments on this contract. In the main description, document the interface’s overall purpose and the contract that it defines. Standard metadata tags such as `@author`, `@version`, `@since`, and `@see` are also applicable.

Document each method declaration in the interface as a standard method. Clearly explain the method’s expected behavior, parameters, and return values. This documentation sets expectations for any class that implements the interface.

For an example of an interface with an ApexDoc comment, see [ApexDoc Examples](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-doc-examples.md).

## Enums

[Enums ](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/datatypes/langcon-apex-enums.md) in Apex define an abstract data type with a finite set of named constant values. In the main description, document the enum’s purpose and the set of concepts that it represents. You can also use standard tags such as `@author`, `@version`, `@since`, and `@see`.

Clarify individual enum constants if their names aren’t self-explanatory. Either describe a constant’s definition in the enum type’s ApexDoc main description, or use standard block comments that directly precede the line for the constant.

Apex enums implicitly include methods such as `values()`, `valueOf(String)`, `name()`, and `ordinal()`. These standard methods generally don’t require explicit documentation within each specific enum’s ApexDoc comment.

Here’s an example ApexDoc comment for the `Season` enum.



```apex
/**
 * Potential seasons of the year
 */
public enum Season {
  WINTER,
  SPRING,
  SUMMER,
  FALL
}

```

## Methods and Constructors

[Method](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-defining-methods.md) and [constructor](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-constructors.md) documentation is critical for understanding how to use an Apex class.

When you document method and constructor parameters, use the `@param` block tag. Each parameter must have a corresponding `@param` tag. In the parameter description, describe the parameter’s name, its purpose, and any expectations regarding its type or content. Descriptions can include statements such as ‌“Cannot be null” or “A valid 18-character ID”.

For methods that return values, use the `@return` block tag. In the description, specify what is returned, including conditions for null values or specific data structures. Descriptions can include statements such as “A List of Account sObjects matching the filter criteria; an empty list if no matches are found.”

Use the `@throws` block tag to list all significant checked and unchecked exceptions that the method can explicitly throw, along with the conditions causing them. This documentation is crucial for identifying gaps in error handling.

For examples of methods and constructors with ApexDoc comments, see [ApexDoc Examples](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-doc-examples.md).

## Properties and Variables

Document public or global properties and class member variables that form part of a class’s public API.

In the ApexDoc comment’s main description section, explain the property’s purpose, its data type if it’s unclear from the method declaration, and any important usage notes. For example, include whether the property is read-only after initialization, or its default value. Block tags such as `@see`, `@since`, and `@deprecated` can also be applicable.

Here’s an example ApexDoc comment for the public `maxRetries` variable.



```apex
/**
 * Stores the maximum number of retry attempts for an operation.
 * Defaults to 3 if not explicitly set.
 * @since 0.1.1
 */
public Integer maxRetries {
  get {
    return maxRetries ?? 3;
  }
  set { maxRetries = value; }
}

```

## Triggers

[Apex triggers](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers.md) are event-driven pieces of code that execute in response to specific database operations. Apex trigger definitions provide significant context, so we strongly recommend that you delegate all business logic to a separate handler class or a trigger framework. Therefore, ApexDoc doesn’t have any trigger-specific comment specifications.

However, you can still include standard ApexDoc tags such as `@since` and `@see`. For example, here’s a ApexDoc comment for the `Opportunity` trigger.



```apex
/**
 * @since 1.3.2
 */
trigger OpportunityTrigger on Opportunity (
  before insert,
  after insert,
  before update,
  after update,
  before delete,
  after delete,
  after undelete
) {
  new OpportunityTriggerHandler().run();
}

```

## Annotations

[Apex annotations](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation.md), such as `@AuraEnabled` and `@Future`, modify the way a class or method is used by the platform and other code. For an element that has an annotation, document the implications of that annotation for the element’s behavior or usage.

Refer to this table as you write ApexDoc comments for elements with Apex annotations.

| Apex Annotation                                                                        | Guidance for the ApexDoc Comment of the Annotated Element                                                                                                                                                                                                                                  |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`@AuraEnabled`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-auraenabled.md)                    | If the element is exposed to Lightning components for client-side access, document whether `(cacheable=true)`. Describe the implications of this cache setting.                                                                                                                            |
| [`@InvocableMethod`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-invocablemethod.md)            | If the element is callable from Flow Builder, explain the element’s function as an invocable action. Mention `label` and `description` attributes from the annotation if they provide important context. Use `@param` and `@return` for the element’s specific input and output structure. |
| [`@InvocableVariable`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-invocablevariable.md)        | Clarify the variable’s specific role, data type, and any constraints or expectations for the action.                                                                                                                                                                                       |
| [`@RestResource(urlMapping=...)`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-rest-resource.md) | Describe the overall resource. Also document the annotated Apex REST methods (`@HttpDelete`, `@HttpGet`, `@HttpPatch,` `@HttpPost`, or `@HttpPut`) with their specific roles.                                                                                                              |
| [`@Deprecated`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-deprecated.md)                      | Include the `@deprecated` tag. Explain the reason for the deprecation and specify the recommended alternative.                                                                                                                                                                             |
| [`@Future`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-future.md)                              | Describe the implications of running the method asynchronously. For example, you can specify whether the method runs in a separate transaction, describe governor limit considerations, and explain callout behavior.                                                                      |
| [`@IsTest`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-istest.md)                              | Briefly describe the scenario or functionality being tested. Test documentation is often excluded from public API docs. If `seeAllData` is `true`, explain why this setting is necessary. If `onInstall` is `true`, explain why this setting is necessary.                                 |
| [`@ReadOnly`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-readonly.md)                          | Explain if the element is used for performance with large query sets or specific APIs.                                                                                                                                                                                                     |
| [`@TestSetup`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-testsetup.md)                        | Describe the common test data being created.                                                                                                                                                                                                                                               |
| [`@TestVisible`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-testvisible.md)                    | Describe the rationale for the element’s annotation. For example, on private or protected member methods or variables, document “Visibility modified for testing purposes.”                                                                                                                |
| [`@SuppressWarnings`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-suppresswarnings.md)          | Specify the warning that the third-party tool suppresses and briefly explain the rationale for the suppression if it’s not self-evident.                                                                                                                                                   |
| [`@NamespaceAccessible`](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-namespaceaccessible.md)    | Clarify if this annotation restricts exposure compared to global access or why this level of access is appropriate.                                                                                                                                                                        |

**See Also**

- [ApexDoc Comment Structure and Tags](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-doc-format.md)
- [ApexDoc Examples](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-doc-examples.md)

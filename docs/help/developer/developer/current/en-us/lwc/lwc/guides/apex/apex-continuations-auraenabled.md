---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d82c471564e44ba223a3d173cd0e288405954430cbefd7714f245cea0457f05f
title: "@AuraEnabled Annotations for Continuations"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/apex/apex-continuations-auraenabled.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/apex-continuations-auraenabled.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64c55aeafb652aab3699cbf0eb16df6c3f7bb61cfdab5ce694f362d81896436e
products:
  - Salesforce Platform
---
# `@AuraEnabled` Annotations for Continuations

Continuations use the `@AuraEnabled` annotation for Apex code. Here are the rules for usage.

- **`@AuraEnabled(continuation=true)`**

  An Apex controller method that returns a continuation must be annotated with `@AuraEnabled(continuation=true)`.

- **`@AuraEnabled(continuation=true cacheable=true)`**

  To cache the result of a continuation action, set `cacheable=true` on the annotation for the Apex callback method.

  **note:** There’s a space, **not a comma**, between `continuation=true cacheable=true`.

## Caching Considerations

It's best practice to set `cacheable=true` on all methods involved in the continuation chain, including the method that returns a `Continuation` object.

In this example, the Apex method that returns the continuation, `startRequest()`, and the callback, `processResponse()`, both contain `cacheable=true` in their `@AuraEnabled` annotation.

```apex
// Action method
@AuraEnabled(continuation=true cacheable=true)
public static Object startRequest() { }

// Callback method
@AuraEnabled(cacheable=true)
public static Object processResponse(List<String> labels,
  Object state) { }
```

## Cacheable Setting Behavior

Here's a table that summarizes the behavior with different settings of the `cacheable` attribute in `@AuraEnabled`.

| Method Returning Continuation Object Annotated with `cacheable=true` | Callback Method Annotated with `cacheable=true` | Valid?                   | Can be Called Using `@wire`?                | Is Action Response Cached on Client? |
| -------------------------------------------------------------------- | ----------------------------------------------- | ------------------------ | ------------------------------------------- | ------------------------------------ |
| Yes                                                                  | Yes                                             | Yes                      | Yes                                         | Yes                                  |
| Yes                                                                  | No                                              | No (throws an exception) | N/A                                         | N/A                                  |
| No                                                                   | Yes                                             | Yes                      | No (all methods must have `cacheable=true`) | No                                   |
| No                                                                   | No                                              | Yes                      | No                                          | No                                   |

**See Also**

- [Make Long-Running Callouts with Continuations](https://developer.salesforce.com/docs/platform/lwc/guide/apex-continuations.md)
- [Call Apex Methods](https://developer.salesforce.com/docs/platform/lwc/apex/apex.md)

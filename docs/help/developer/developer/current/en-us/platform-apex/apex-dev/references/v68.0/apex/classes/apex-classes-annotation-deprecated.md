---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c9bb49a4a01865c1df5f685e1c79bb7c26520f2518397d58aa2e4e11ae8cdb2
title: Deprecated Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/classes/apex-classes-annotation-deprecated.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-deprecated.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da997ebaf42be3907770c9361f434361cc1a1fe9fe993553f4462f51c4c68aa3
products:
  - Salesforce Platform
---

# Deprecated Annotation

Use the `Deprecated` annotation to identify methods, classes, exceptions, enums, interfaces, or variables that can no longer be referenced in subsequent releases of the [managed package](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-dev.md) in which they reside. This annotation is useful when you’re refactoring code in managed packages as the requirements evolve. New subscribers can’t see the deprecated elements, while the elements continue to function for existing subscribers and API integrations.

The following code snippet shows a deprecated method. The same syntax can be used to deprecate classes, exceptions, enums, interfaces, or variables.



```apex
  @Deprecated
  // This method is deprecated. Use myOptimizedMethod(String a, String b) instead.
  global void myMethod(String a) {

}
```

Note the following rules when deprecating Apex identifiers:

- Unmanaged packages can’t contain code that uses the `deprecated` keyword.
- When an Apex item is deprecated, all `global` access modifiers that reference the deprecated identifier must also be deprecated. Any global method that uses the deprecated type in its signature, either in an input argument or the method return type, must also be deprecated. A deprecated item, such as a method or a class, can still be referenced internally by the package developer.
- `webservice` methods and variables can’t be deprecated.
- You can deprecate an `enum` but you can’t deprecate individual `enum` values.
- You can deprecate an interface but you can’t deprecate individual methods in an interface.
- You can deprecate an abstract class but you can’t deprecate individual abstract methods in an abstract class.
- You can’t remove the `Deprecated` annotation to undeprecate something in Apex after you’ve released a package version where that item in Apex is deprecated.

For more information about package versions, see [Managed Package Types](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-dev.md).

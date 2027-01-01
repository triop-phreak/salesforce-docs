---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 30a6214baf3ac5759d7840444e3c6d169460b3513a8c60137023f29891a4fc3e
title: Deprecated Annotation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/apex_classes_annotation_deprecated.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_deprecated.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61c9ddfec13928ffa6c44476f48cc6a5a5938ab48b18f1a4514ff38f2eee75e5
---
# Deprecated Annotation

Use the Deprecated annotation to identify methods, classes, exceptions, enums, interfaces, or variables that can no longer be referenced in subsequent releases of the [managed package](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_manpkgs_dev.htm "Salesforce supports the creation and distribution of Apex through different types of packages. Understand the distinctions between package types, and recognize that Apex behavior can vary across them.") in which they reside. This annotation is useful when you’re refactoring code in managed packages as the requirements evolve. New subscribers can’t see the deprecated elements, while the elements continue to function for existing subscribers and API integrations.

The following code snippet shows a deprecated method. The same syntax can be used to deprecate classes, exceptions, enums, interfaces, or variables.

  @Deprecated
  // This method is deprecated. Use myOptimizedMethod(String a, String b) instead.
  global void myMethod(String a) {
   
}

Note the following rules when deprecating Apex identifiers:

- Unmanaged packages can’t contain code that uses the deprecated keyword.
- When an Apex item is deprecated, all global access modifiers that reference the deprecated identifier must also be deprecated. Any global method that uses the deprecated type in its signature, either in an input argument or the method return type, must also be deprecated. A deprecated item, such as a method or a class, can still be referenced internally by the package developer.
- webservice methods and variables can’t be deprecated.
- You can deprecate an enum but you can’t deprecate individual enum values.
- You can deprecate an interface but you can’t deprecate individual methods in an interface.
- You can deprecate an abstract class but you can’t deprecate individual abstract methods in an abstract class.
- You can’t remove the Deprecated annotation to undeprecate something in Apex after you’ve released a package version where that item in Apex is deprecated.

For more information about package versions, see [Managed Package Types](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_manpkgs_dev.htm "Salesforce supports the creation and distribution of Apex through different types of packages. Understand the distinctions between package types, and recognize that Apex behavior can vary across them.").

- [← Previous](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_BeforeClass.htm "BeforeClass Annotation (Developer Preview)")
- [Next →](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_future.htm "Future Annotation")
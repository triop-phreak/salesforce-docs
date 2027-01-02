---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cbc98aa88a8161a179f6823d385d7406f5bf1118ff0179bc864f102d60a5be9
title: Expose Apex Methods to Lightning Web Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/apex/apex-expose-method.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/apex-expose-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11ca7b8b95bb4968ff28b0d6e66b0bce9b85abe49ad146e2ec008a44d5d82142
products:
  - Salesforce Platform
---
# Expose Apex Methods to Lightning Web Components

To expose an Apex method to a Lightning web component, the method must be `static` and either `global` or `public`. Annotate the method with `@AuraEnabled`.

## Syntax

```apex
public with sharing class ContactController {
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContactList() {
        return [
            SELECT Id, Name, Title, Phone, Email, Picture__c
            FROM Contact
            WHERE Picture__c != null
            WITH USER_MODE
            LIMIT 10
        ];
    }
}
```

These types are supported for input and output.

- [Primitive](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/ref_attr_types_basic.htm)—Boolean, Date, DateTime, Decimal, Double, Integer, Long, and String.
- [sObject](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/ref_attr_types_object_salesforce.htm)—standard and custom sObjects are both supported.
- [Apex](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/ref_attr_types_apex.htm#ref_attr_types_apex)—an instance of an Apex class. (Most often a custom class.)
- [Collection](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/ref_attr_types_collection.htm)—a collection of any of the other types.

**note:** - An Apex inner class as a parameter or return value for an Apex method that's called by a Lightning web component isn’t supported.
- The `@NamespaceAccessible` Apex annotation for an `@AuraEnabled` Apex method referenced from a Lightning web component isn’t supported. A Lightning web component installed from a package can’t call an Apex method from an Apex class in another package, even if both packages are in the same namespace.

## Usage

The Lightning Component framework doesn’t enforce any rules about the location of Apex classes. If you’re using Salesforce DX, place Apex classes in the `<app dir>/main/default/classes` directory.

When you construct your Apex method, you must decide whether to pass in the parameters as primitives, or as complex data types—like an Apex class or an sObject.

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has an [`apexImperativeMethodWithParams`](https://github.com/trailheadapps/lwc-recipes/blob/master/force-app/main/default/lwc/apexImperativeMethodWithParams) and [`apexImperativeMethodWithComplexParams` component](https://github.com/trailheadapps/lwc-recipes/blob/master/force-app/main/default/lwc/apexImperativeMethodWithComplexParams) example that calls a method with primitives or complex parameters.

**See Also**

- [_Apex Developer Guide_: Static Methods](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_static.htm)
- [_Apex Developer Guide_: Access Modifiers](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_access_modifiers.htm)

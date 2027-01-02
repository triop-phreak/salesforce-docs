---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 889cd19795dce79646d09a3d1dab8b7f7617c5a05fe12a1ef589cd3712699077
title: Overriding Default Visualforce Remote Objects Operations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/javascript/pages-remote-objects-using-override-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-remote-objects-using-override-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7bf11d29f739a1c06247b9042ecc5ee78781cbfe71ef64b19744d6a8d0b0a35
products:
  - Salesforce Platform
---

# Overriding Default Visualforce Remote Objects Operations

Override the default Remote Objects operations with your own Apex code to extend or customize the behavior of Remote Objects.

Behind the scenes of Remote Objects, the basic operations—`create()`, `retrieve()`, `update()`, and `del()`—use a Remote Objects controller that’s the equivalent of the standard controller for normal Visualforce pages. You can override Remote Objects operations to extend or replace the built-in behavior of this controller. Overrides of Remote Objects operations are written in Apex and take effect by adding them to your page’s Remote Objects definitions.

**note:** You can’t override the `upsert()` operation. It’s just a convenience function, and behind the scenes it delegates to either `create()` or `update()`. When you override either of those methods, the overridden method is automatically used by `upsert()` as appropriate.

## Remote Objects Access Definitions for Method Overrides

To override a Remote Objects operation with a remote method, set the attribute for the operation to the method that replaces the default method. For example, here’s how to override the `create()` operation for contacts with a remote method.

```visualforce
<apex:remoteObjectModel name="Contact" fields="FirstName,LastName,Phone" 
    create="{!$RemoteAction.RemoteObjectContactOverride.create}"/>
```

The attribute takes a Visualforce expression that references the `@RemoteAction` method to use as the override for the built-in `create()` operation. The expression takes the form of `$RemoteAction.OverrideClassName.overrideMethodName`, where the `$RemoteAction` global handles your organization namespace, as it does for JavaScript remoting. Note that the class that contains the `@RemoteAction` method needs to be set as the page’s controller or as a controller extension for the page.

With this declaration, whenever your page’s JavaScript code calls the `create()` function for a contact Remote Object, instead of using the Remote Objects controller, your remote method will be called.

## Remote Objects Override Methods

Remote Objects override methods are written as `@RemoteAction` methods in an Apex class, which you add to your page as a controller or controller extension.

The method signature for an override method is:

```apex
@RemoteAction
public static Map<String,Object> methodName(String type, Map<String,Object> fields)
```

The `type` parameter is the sObject type that’s being acted upon, and the `fields` map is a collection that contains the values that were set on the Remote Object before the overridden method was called.

The return value is a map that represents the result of a Remote Objects operation. This map typically include the results of the call, the status, and any custom data that you want to provide as part of your custom method.

The simplest way to construct a valid return map is to use the `RemoteObjectController`. This is the standard controller that provides the built-in functionality for Remote Objects, and you can delegate data manipulation language (DML) operations to it by passing along your method’s parameters. For example, here’s a `create()` method that does nothing more than the built-in version of `create()` does:

```apex
@RemoteAction
public static Map<String, Object> create(String type, Map<String, Object> fields) {
    Map<String, Object> result = RemoteObjectController.create(type, fields);
    return result;
}
```

This method is effectively a no-op; that is, this method does exactly the same thing the built-in version would have done, nothing more and nothing less. Your override methods can execute whatever additional Apex you need to, including logging, additional DML, other method calls, and so on. For a more complete example of a Remote Objects override method, and the page that uses it, see [An Example of Using Remote Method Overrides in Remote Objects](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-remote-objects-example-overrides.md).

**important:** The `RemoteObjectController` standard controller automatically handles sharing rules, ownership, and other security concerns for Remote Objects. In contrast, methods in a custom controller or controller extension operate in system mode by default, which allows full access to all data in the organization. This behavior is the same as for standard Visualforce pages that use custom controllers or controller extensions. When you write the controller code, you need to handle access rights and other concerns yourself.

As a best practice, use the `with sharing` keyword for your controller or controller extension class, and delegate as much as you can to the `RemoteObjectController`.

**See Also**  


-   [Creating Records with Remote Objects](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-remote-objects-using-create.md)
-   [Deleting Records with Remote Objects](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-remote-objects-using-delete.md)
-   [Retrieving Records with Remote Objects](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-remote-objects-using-retrieve.md)
-   [Updating Records with Remote Objects](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-remote-objects-using-update.md)


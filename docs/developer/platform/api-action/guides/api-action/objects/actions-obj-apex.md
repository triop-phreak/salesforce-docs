---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fde9817bdac22a48ff5b04e0bac971cac1a8373256c663b4c8b7476e00dd6932
title: Apex Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-apex.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-apex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49bdc3544485a9efad2477bf65b1e02262ad18dc3f4f16da003db0dd5717456e
products:
  - Salesforce Platform
---

# Apex Actions

Invoke Apex methods annotated with `@InvocableMethod` and include custom parameters with `@InvocableVariable`.

This object is available in API version 33.0 and later.

## Supported REST HTTP Methods

**URIs:**

-   Get a list of available Apex actions: `/services/data/vXX.X/actions/custom/apex`
-   Get information about a specific Apex action: `/services/data/vXX.X/actions/custom/apex/action_name`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

**Parameters:** None

**Example**

This example invokes the Apex action called `ActionTestWithSObject`, which takes a list of Accounts, increases the employee count for each account by one, and returns an updated list of account IDs. The top-level key name in the JSON request body must be `inputs`.

```nolang
POST /services/data/vXX.X/actions/custom/apex/ActionTestWithSObject

{
 
 "inputs": [
  {
   "objects": {
    "attributes" : {
     "type" : "Account"
    },
    "Name": "Acme"
   }
  },
  {
   "objects": {
    "attributes" : {
     "type" : "Account"
    },
    "Name": "Global Media"
   }
  }
 ]
}
```

Here's the Apex code.

```apex
public class ActionTestWithSObject {
 
 @InvocableMethod(label='Action Test With sObject' description='Given a list of sObjects (Accounts), increase employee count by one and return account ID' category='Account')
 public static List<String> getAccountNames(List<Account> objects) {
 
  List<String> accountIds = new List<String>();
  Map<Id, Account> accountsMap = new Map<Id, Account>(objects);
  Map<Id, Account> retrievedAccountMap = new Map<Id, Account>([SELECT Id, NumberOfEmployees FROM Account WHERE Id in :accountsMap.keySet()]);
 
  for (Account a : objects) {
   Account ra = retrievedAccountMap.get(a.Id);
   ra.NumberOfEmployees = ra.NumberOfEmployees == null ? 1 : ra.NumberOfEmployees + 1;
   accountIds.add(ra.Id);
  }
  update retrievedAccountMap.values();
  return accountIds;
 }
}
```

The resource is the name of the Apex class, not the Apex method. In this example, the resource is /ActionTestWithSObject, not /getAccountNames.

-   Describe and invoke for an Apex action respect the profile access for the Apex class. If you don't have access, an error is issued.
-   Describe for an Apex action returns only one level of fields for Apex-defined inputs or outputs. You can access top-level fields, but not the fields of any nested Apex-defined objects.
-   If you add an Apex action to a flow, and then remove the `@InvocableMethod` annotation from the Apex class, you get a runtime error in the flow.
-   If an Apex action is used in a flow, packageable components that reference these elements aren't automatically included in the package. To deploy the package successfully, manually add those referenced components to the package.
-   An Apex invocable action can be declared `public` or `global` in a managed package. However, that action doesn't appear in Flow Builder's list of available Apex actions. Flows within the same managed package can still refer to these invocable actions. Global Apex invocable actions in a managed package can be used in flows outside the managed package, anywhere in the organization, and appear in Flow Builder's list of available Apex actions.

## Inputs

Supply input values that correspond to the Apex action.

-   A POST request body must use the JSON format specified in [Invoking Actions](https://developer.salesforce.com/docs/platform/api-action/intro/actions-intro-invoking.md#invoking-actions).
-   Apex methods annotated with `@InvocableMethod` must take a List as an input and return a List or `Null`. For more information, see [`@InvocableMethod` Annotation](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_InvocableMethod.htm) in the *Apex Developer Guide*.
-   Only the following primitive types are supported as inputs in a POST request body:

    -   `Blob`
    -   `Boolean`
    -   `Date`
    -   `Datetime`
    -   `Decimal`
    -   `Double`
    -   `ID`
    -   `Integer`
    -   `Long`
    -   `String`
    -   `Time`
-   Concrete types inherited from the sObject. In the previous example, the inherited concrete type is Account.
-   A user-defined type, containing variables of the supported types and with the `InvocableVariable` annotation. To implement your data type, create a custom global or public Apex class. The class must contain at least one member variable with the invocable variable annotation.

## Outputs

The Apex InvocableMethod determines the output values.

**See Also**  


-   [Flow Actions](https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-flow.md)
-   [*Apex Developer Guide*: InvocableMethod Annotation](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_InvocableMethod.htm)
-   [*REST API Developer Guide* : Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_actions_invocable.htm)


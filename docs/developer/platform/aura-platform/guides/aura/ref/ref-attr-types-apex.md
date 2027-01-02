---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f62e15a1c62da7aa7bf4c14ebd9855b347b915153ca368cf47d5925bc4a2011
title: Custom Apex Class Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref/ref-attr-types-apex.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-attr-types-apex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07cb1dc17497d0a3ec82a42414b202264993cbd30a25dc90c81a720cdebb0fc0
products:
  - Salesforce Platform
---

# Custom Apex Class Types

An Aura component attribute type can correspond to values held in an Apex class. An attribute type can be a custom Apex class, a List standard Apex class, or a Map standard Apex class. To use values held in other standard Apex classes, first create a custom Apex class, and then copy the needed values from instances of the standard class into your custom class.

See the [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm) standard Apex class and the [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm) standard Apex class in the Apex Reference Guide.

**note:** Custom Apex classes used for Aura component attributes can’t be inner classes or use inheritance. Although these Apex language features can work in some situations, there are known issues, and their use is unsupported in all cases.

## Supported Apex Data Types

When an instance of an Apex class is returned from a server-side action, the framework serializes the return data into JSON format. Only the values of `public` instance properties and methods annotated with `@AuraEnabled` are serialized and returned.

These Apex data types are serialized from `@AuraEnabled` properties and methods. They are supported as Aura component attributes.

- Primitive types except for BLOB
- Objects
- sObjects
- Lists and Maps if they hold elements of a supported type

## Custom Apex Class Example

This example shows an Aura component called `AccountCardComponent`. When a user clicks **Show Account**, the page shows a card with the name of the account that has the specified ID.

`AccountData` is a custom Apex wrapper class that holds three strings.

```apex
<!-- AccountData.apxc -->
public class AccountData {
    @AuraEnabled public String accountName {get;set;}
    @AuraEnabled public String accountOwnershipType {get;set;}
    @AuraEnabled public String accountIndustry {get;set;}
}
```

The Apex server-side controller creates an `AccountData` object, and then returns the object to the JavaScript client-side controller.

```apex
<!-- AccountCardApexController.apxc -->
public class AccountCardApexController {
    @AuraEnabled
    public static AccountData account() {
        Account myAccount = [SELECT Name FROM Account WHERE Id='001Z5000001QaPTIA0'];
        AccountData account = new AccountData();
        account.accountName = myAccount.Name;
        return account;
    }
}
```

The JavaScript client-side controller retrieves the object from the Apex server-side controller by calling `getAccount()`. The controller then sets the result in the component’s `account` attribute, which is refreshed in the UI.

```javascript
<!-- AccountCardController.js -->
({
    getAccount : function(cmp) {
        var action = cmp.get("c.account");
        action.setCallback(this, function(response) {
            var state = response.getState();
            if(cmp.isValid() && state === "SUCCESS") {
                var accountResponse = response.getReturnValue();
                cmp.set("v.account", accountResponse);
            }
        });
        $A.enqueueAction(action);
    }
})
```

The Aura component markup contains an `<aura:attribute>` tag with `name="account"`. The attribute `type` is set to `"AccountData"`.

```apex
<!-- AccountCardComponent.cmp -->
<aura:component implements="flexipage:availableForAllPageTypes" access="global"
    controller="AccountCardApexController">
    <aura:attribute name="account" type="AccountData" />
    <lightning:button onclick="{!c.getAccount}" label="Show Account"/>
    <div class="slds-p-bottom_medium" />
    <aura:if isTrue="{!v.account}">
        <lightning:card title="{!v.account.accountName}">
        </lightning:card>
    </aura:if>
</aura:component>
```

## List of Custom Apex Objects Example

If an attribute can contain more than one element, use a list.

This example shows an Aura component called `AccountCardsComponent` that uses the same `AccountData` custom Apex class as the previous example. When a user clicks **Show Accounts**, the page displays a list of cards with the account’s name, industry, and ownership type.

The Apex server-side controller creates an list of `AccountData` objects, and then returns the list to the JavaScript client-side controller.

```apex
<!-- AccountCardsApexController.apxc -->
public class AccountCardsApexController {
    @AuraEnabled
    public static List<AccountData> accounts() {
    List<Account> MyAccounts = [SELECT Name, Industry, Ownership
        FROM Account LIMIT 50];
        List<AccountData> accounts = new List<AccountData>();
        for(Account acc:MyAccounts) {
            AccountData account = new AccountData();
            account.accountName = acc.Name;
            account.accountIndustry = acc.Industry;
            account.accountOwnershipType = acc.Ownership;
            accounts.add(account);
        }
        return accounts;
    }
}
```

The JavaScript client-side controller retrieves the list from the Apex server-side controller by calling `getAccounts()`. The controller then sets the result in the component’s `accounts` attribute, which is refreshed in the UI.

```javascript
<!-- AccountCardsController.js -->
({
    getAccounts : function(cmp) {
        var action = cmp.get("c.accounts");
        action.setCallback(this, function(response) {
            var state = response.getState();
            if(cmp.isValid() && state === "SUCCESS") {
                var accountsResponse = response.getReturnValue();
                cmp.set("v.accounts", accountsResponse);
            }
        });
        $A.enqueueAction(action);
    }
})
```

The Aura component markup contains an `<aura:attribute>` tag with `name="accounts"`. To set `type="AccountData[]"`, array syntax is used because the attribute holds multiple `AccountData` objects.

```nolang
<!-- AccountCardsComponent.cmp -->
<aura:component implements="flexipage:availableForAllPageTypes" access="global"
    controller="AccountCardsApexController">
    <aura:attribute name="accounts" type="AccountData[]" />
    <lightning:button onclick="{!c.getAccounts}" label="Show Accounts" />
    <div class="slds-p-bottom_medium" />
    <aura:iteration var="acc" items="{!v.accounts}">
        <lightning:card title="{!acc.accountName}">
            <p class="slds-p-horizontal_small">
                Industry: {!acc.accountIndustry} Type: {!acc.accountOwnershipType}
            </p>
        </lightning:card>
    </aura:iteration>
</aura:component>
```

**See Also**

- [Returning Data from an Apex Server-Side Controller](https://developer.salesforce.com/docs/platform/aura-platform/controllers-server/controllers-server-apex-returning-data.md)
- [AuraEnabled Annotation](https://developer.salesforce.com/docs/platform/aura-platform/controllers-server/controllers-server-apex-auraenabled-annotation.md)
- [Using Apex to Work with Salesforce Records](https://developer.salesforce.com/docs/platform/aura-platform/apex/apex-records.md)
- [_Apex Developer Guide_: Data Types](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_data_types.htm)

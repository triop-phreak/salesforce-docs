---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98ac1a9aaccbd46feda26cf3944fdd896164425e04c0982cf394dbc6a732a7ff
title: QuickAction Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/quickaction/apex-class-system-quickaction.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-quickaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4d29879de1fc66a67e9563905fe0f948d883860ab9bceb035524e53c191b2de
products:
  - Salesforce Platform
---

# QuickAction Class

Use Apex to request and process actions on objects that allow custom fields, on objects that appear in a Chatter feed, or on objects that are available globally.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Example

In this sample, the trigger determines if the new contacts to be inserted are created by a quick action. If so, it sets the `WhereFrom__c` custom field to a value that depends on whether the quick action is global or an Account action. Otherwise, if the inserted contacts don’t originate from a quick action, the `WhereFrom__c` field is set to `'NoAction'`.


```apex
trigger accTrig2 on Contact (before insert) {
    for (Contact c : Trigger.new) {
        if (c.getQuickActionName() == QuickAction.CreateContact) {
            c.WhereFrom__c = 'GlobalAction';
        } else if (c.getQuickActionName() == Schema.Account.QuickAction.CreateContact) {
            c.WhereFrom__c = 'AccountAction';
        } else if (c.getQuickActionName() == null) {
            c.WhereFrom__c = 'NoAction';
        } else {
            Assert.fail('Unexpected quick action: ' + c.getQuickActionName());
        }
    }
}
```

This sample performs a global action—`QuickAction.CreateContact`–on the passed-in contact object.


```apex
public Id globalCreate(Contact c) { 
    QuickAction.QuickActionRequest req = new QuickAction.QuickActionRequest();
    req.quickActionName = QuickAction.CreateContact;
    req.record = c;
    QuickAction.QuickActionResult res = QuickAction.performQuickAction(req);
    return c.id;
}
```

**See Also**  


-   [QuickActionRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-quickaction/quickactionrequest/apex-class-quickaction-quickactionrequest.md)
-   [QuickActionResult Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-quickaction/quickactionresult/apex-class-quickaction-quickactionresult.md)

## QuickAction Methods

The following are methods for `QuickAction`. All methods are static.

-   **[describeAvailableQuickActions(parentType)](#describeavailablequickactionsparenttype)**  


    Returns metadata information for the available quick actions of the provided parent object.

-   **[describeQuickActions(sObjectNames)](#describequickactionssobjectnames)**  


    Returns the metadata information for the provided quick actions.

-   **[performQuickAction(quickActionRequest)](#performquickactionquickactionrequest)**  


    Performs the quick action specified in the quick action request and returns the action result.

-   **[performQuickAction(quickActionRequest, allOrNothing)](#performquickactionquickactionrequest-allornothing)**  


    Performs the quick action specified in the quick action request with the option for partial success, and returns the result.

-   **[performQuickActions(quickActionRequests)](#performquickactionsquickactionrequests)**  


    Performs the quick actions specified in the quick action request list and returns action results.

-   **[performQuickActions(quickActionRequests, allOrNothing)](#performquickactionsquickactionrequests-allornothing)**  


    Performs the quick actions specified in the quick action request list with the option for partial success, and returns action results.


### describeAvailableQuickActions(parentType)

Returns metadata information for the available quick actions of the provided parent object.

#### Signature

`public static List<QuickAction.DescribeAvailableQuickActionResult> describeAvailableQuickActions(String parentType)`



#### Parameters

-   **_parentType_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The parent object type. This can be an object type name ('Account') or 'Global' (meaning that this method is called at a global level and not an entity level).

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[QuickAction.DescribeAvailableQuickActionResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-quickaction/describeavailablequickactionresult/apex-class-quickaction-describeavailablequickactionresult.md#describeavailablequickactionresult-class)>

The metadata information for the available quick actions of the parent object.

#### Example


```apex
// Called for Account entity.
List<QuickAction.DescribeAvailableQuickActionResult> result1 = 
    QuickAction.DescribeAvailableQuickActions('Account');  

// Called at global level, not entity level.
List<QuickAction.DescribeAvailableQuickActionResult> result2 = 
    QuickAction.DescribeAvailableQuickActions('Global');  
```

### describeQuickActions(sObjectNames)

Returns the metadata information for the provided quick actions.

#### Signature

`public static List<QuickAction.DescribeQuickActionResult> describeQuickActions(List<String> sObjectNames)`



#### Parameters

-   **_sObjectNames_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)\> The names of the quick actions. The quick action name can contain the entity name if it is at the entity level ('Account.QuickCreateContact'), or 'Global' if used for the action at the global level ('Global.CreateNewContact').

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[QuickAction.DescribeQuickActionResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-quickaction/describequickactionresult/apex-class-quickaction-describequickactionresult.md#describequickactionresult-class)>

The metadata information for the provided quick actions.

#### Example


```apex
// First 3 parameter values are for actions at the entity level. 
// Last parameter is for an action at the global level.
List<QuickAction.DescribeQuickActionResult> result = 
    QuickAction.DescribeQuickActions(new List<String> {
        'Account.QuickCreateContact', 'Opportunity.Update1', 
        'Contact.Create1', 'Global.CreateNewContact' });
```

### performQuickAction(quickActionRequest)

Performs the quick action specified in the quick action request and returns the action result.

#### Signature

`public static QuickAction.QuickActionResult performQuickAction(QuickAction.QuickActionRequest quickActionRequest)`



#### Parameters

-   **_quickActionRequest_**: Type: [QuickAction.QuickActionRequest](https://developer.salesforce.com/docs/platform/apex-ref/ns-quickaction/quickactionrequest/apex-class-quickaction-quickactionrequest.md#quickactionrequest-class)

#### Return Value

Type: [QuickAction.QuickActionResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-quickaction/quickactionresult/apex-class-quickaction-quickactionresult.md#quickactionresult-class)

### performQuickAction(quickActionRequest, allOrNothing)

Performs the quick action specified in the quick action request with the option for partial success, and returns the result.

#### Signature

`public static QuickAction.QuickActionResult performQuickAction(QuickAction.QuickActionRequest quickActionRequest, Boolean allOrNothing)`



#### Parameters

-   **_quickActionRequest_**: Type: [QuickAction.QuickActionRequest](https://developer.salesforce.com/docs/platform/apex-ref/ns-quickaction/quickactionrequest/apex-class-quickaction-quickactionrequest.md#quickactionrequest-class)
-   **_allOrNothing_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Specifies whether this operation allows partial success. If you specify `false` for this argument and a record fails, the remainder of the DML operation can still succeed. This method returns a result object that can be used to verify which records succeeded, which failed, and why.

#### Return Value

Type: [QuickAction.QuickActionResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-quickaction/quickactionresult/apex-class-quickaction-quickactionresult.md#quickactionresult-class)

### performQuickActions(quickActionRequests)

Performs the quick actions specified in the quick action request list and returns action results.

#### Signature

`public static List<QuickAction.QuickActionResult> performQuickActions(List<QuickAction.QuickActionRequest> quickActionRequests)`



#### Parameters

-   **_quickActionRequests_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[QuickAction.QuickActionRequest](https://developer.salesforce.com/docs/platform/apex-ref/ns-quickaction/quickactionrequest/apex-class-quickaction-quickactionrequest.md#quickactionrequest-class)\>

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[QuickAction.QuickActionResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-quickaction/quickactionresult/apex-class-quickaction-quickactionresult.md#quickactionresult-class)>

### performQuickActions(quickActionRequests, allOrNothing)

Performs the quick actions specified in the quick action request list with the option for partial success, and returns action results.

#### Signature

`public static List<QuickAction.QuickActionResult> performQuickActions(List<QuickAction.QuickActionRequest> quickActionRequests, Boolean allOrNothing)`



#### Parameters

-   **_quickActionRequests_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[QuickAction.QuickActionRequest](https://developer.salesforce.com/docs/platform/apex-ref/ns-quickaction/quickactionrequest/apex-class-quickaction-quickactionrequest.md#quickactionrequest-class)\>
-   **_allOrNothing_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class) Specifies whether this operation allows partial success. If you specify `false` for this argument and a record fails, the remainder of the DML operation can still succeed. This method returns a result object that can be used to verify which records succeeded, which failed, and why.

#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/references/list/apex-methods-system-list.md#list-class)\<[QuickAction.QuickActionResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-quickaction/quickactionresult/apex-class-quickaction-quickactionresult.md#quickactionresult-class)>


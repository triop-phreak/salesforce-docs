---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a13943474086286f4cf1d00a0272c11d67c59b4a21c05a79278fef622709aa6
title: Tips for Building Cross-Object Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_creating_cross_object_notes.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_creating_cross_object_notes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 316590188a3461a256113bf93c2efe3d2f23012038886ae5b037330e6a80801c
description: Keep these tips in mind when working with cross-object formulas.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Tips for Building Cross-Object Formulas

Keep these tips in mind when working with cross-object formulas.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

- Cross-object formulas that reference currency fields convert the value to the currency of the record that contains the formula. If the referenced currency field is from a custom setting, the field value isn’t converted to the record’s currency.
- Salesforce allows a maximum of 10 unique relationships per object in cross-object formulas. The limit is cumulative across all formula fields, rules, and lookup filters. For example, if two different formulas on opportunities reference two different fields of an associated account, only one unique relationship exists (from opportunities to accounts).
- You can’t reference cross-object formulas in roll-up summary fields.
- In cross-object formulas, you can’t reference merge fields for objects related to activities. For example, merge fields for contacts and accounts aren’t available in task and event formulas.
- In cross-object formulas, you can’t reference fields from contacts through person accounts. For more information, see [Using custom formula fields with person accounts](https://help.salesforce.com/apex/HTViewSolution?urlname=Using-custom-formula-fields-with-person-accounts&language=en_US).

## Using the Owner Field

Some objects support different object types for the Owner field, such as a User, Queue, or Calendar. When you create a cross-object formula using Owner on such objects, be explicit about the owner type that you reference.

For example, for owner email where you don’t use queues, your formula is `Owner:User.Email`. If you do use queues, your formula can be

```
IF( ISBLANK( Owner:User.Id ), Owner:Queue.QueueEmail, Owner:User.Email )
```

Here’s how to select Owner object fields on a Lead in the Advanced formula tab.

![Formula Span to Owner](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/formula_span_to_owner.png)

- Owner references aren’t supported in Visualforce pages. For example, on a page with Case as a controller, you can’t include `{!Case.Owner:User.FirstName}`. However, you can include an existing spanning formula on a Visualforce page. For example, if you have a custom text formula `MyFormula__c` on a Case with value `Owner:User.FirstName`, you can include `{!Case.MyFormula__c}` on your Visualforce page.
- Owner references aren’t supported on the Queue object. For example, you can't reference `Owner:Queue.Owner.Email`.
- If your formula has `Owner:User.fieldname` and `Owner:Queue.fieldname`, they count against the limit of 10 unique relationships per object in cross-object formulas.
- On objects that don’t support Queues, User is implicit when referencing Owner. Have your formula as `Owner.fieldname`, not `Owner:User.fieldname`.

## Using `Profile.Name`

The value of the `Profile.Name` merge field differs depending on the context of the cross-object formula field that references it. On detail pages, the value is the profile name, as expected. In list views and reports, the value is the internal value of the associated profile instead. If you use `Profile.Name` in a formula, use it within an `OR` function to ensure that the formula always returns the intended result. For example:

```
IF
     (OR
          (LastModifiedBy.Profile.Name = "Standard User", LastModifiedBy.Profile.Name = "PT2"), 
     "Standard", "Not Standard")
```

None of the above applies to profile names referenced by the `$Profile` global variable.

## Fields That Can’t Be Used In Formulas

Fields that are calculated from other fields, like Name fields

For example, the Account object has an `OwnerId` field that refers to users. The relationship name is Owner.

So you can use the `Owner.Email` field in a formula. But if you try to use `Owner.Name` field in a formula, you get this message: Error: Field name doesn’t exist. Check spelling.

To work around this issue, you can use a formula that builds a name directly. For example, on an Account object, you can use `Owner.FirstName & " " & Owner.LastName`

Polymorphic relationship fields

For example, the Case object has a polymorphic relationship field called `OwnerId` that can refer to Groups or Users. The relationship name is Owner. If you try to use `Owner.Email` in a formula, you get this message: Error: Specify an object type for the Owner Field.

To work around this issue:

1. Create a custom field on the object that has a lookup relationship to the object that you want to use in the formula.
    
    For example, create a `UserOwner` custom field on the Case object that has a lookup relationship to Users.
2. Set the custom field to refer to the object.
    
    To continue the example, set the `UserOwner` field for a specific Case to refer to the required user.
3. Use the custom field in a formula.
    
    For example, you can use `UserOwner__r.Email, or UserOwner__r.FirstName & " " & UserOwner__r.LastName`

#### See Also

- [Build Cross-Object Formulas in the Advanced Formula Tab](https://help.salesforce.com/s/articleView?id=platform.fields_creating_cross_object_advanced.htm&release=264.0.0&type=5 "Create a cross-object formula when building a formula in the Advanced Formula tab or for approvals or rules, such as workflow, validation, assignment, auto-response, or escalation rules.")
- [What Is a Cross-Object Formula?](https://help.salesforce.com/s/articleView?id=platform.customize_cross_object.htm&release=264.0.0&type=5 "A Cross-object formula is a formula that spans two related objects and references merge fields on those objects. A cross-object formula can reference merge fields from a master (“parent”) object if an object is on the detail side of a master-detail relationship. A cross-object formula also works with lookup relationships.")
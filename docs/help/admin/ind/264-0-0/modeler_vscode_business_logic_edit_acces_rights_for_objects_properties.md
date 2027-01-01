---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df7085bd6c2dcc40eb7bc40e68628806beb0309d26ec895c93dea5db1b015bde
title: Edit and Access Rights for Objects and Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_business_logic_edit_acces_rights_for_objects_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_logic_edit_acces_rights_for_objects_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dea24a29e9e196c4f7d37f49ef9a4b3b6dba78d00e8e14dd371d902c03e8f905
description: Use AclObjectType to control the access to certain types of business objects and business object attributes.
products:
  - Consumer Goods
release: "264"
---
# Edit and Access Rights for Objects and Properties

Use AclObjectType to control the access to certain types of business objects and business object attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Here are the types of business objects and attributes that you can control access to and the kind of AclObjectType to use for them:

- Business objects such as BO, LU, LO, and LI: AclObjectType.OBJECT
- Business object attributes such as simple property, lookup object, nested object, and list object: AclObjectType.PROPERTY

A Modeler user is granted all permissions, by using aclPermission.ALL, to interact with objects and their simple properties.

The table lists the JavaScript methods available to change the edit and access rights via a business logic contract.

 
| JavaScript Method | Sample Code |
| --- | --- |
| setAce (outdated) | `acl.setAce({AclObjectType.PROPERTY, sColumnName,AclPermission.VISIBLE, bVisible})` |
| addRight (best practice) | `acl.addRight(AclObjectType.PROPERTY, sColumnName,AclPermission.VISIBLE)` |
| removeRight (best practice) | `acl.removeRight(AclObjectType.PROPERTY, sColumnName,AclPermission.VISIBLE)` |

Do not use the setAce method, which is outdated. There can be some cases where setAce is used in a core contract as addRight and removeRight were added later. The addRight and removeRight methods are up to date and recommended for use.

The syntax for these methods is:

```
/*

* AclObjectType.PROPERTY : "objectType"

* sColumnName : "objectName"

* AclPermission.VISIBLE : "rights"

* bVisible : "grant"

*/
```

## Sample Code for BoCustomer.SetEARights

```
if (hasOrdererRole === false) {
              var aclBoOrderRole = me.getBoOrderRole().getACL();
      
              aclBoOrderRole.removeRight(AclObjectType.PROPERTY, "ordererType", AclPermission.VISIBLE);
              aclBoOrderRole.removeRight(AclObjectType.PROPERTY, "sdoMetaBlocked", AclPermission.VISIBLE);
          }
          if (hasCustomerRole === false) {
              var aclBoCustomerRole = me.getBoCustomerRole().getACL();
      
              aclBoCustomerRole.removeRight(AclObjectType.PROPERTY, "customerNumber", AclPermission.VISIBLE);
              aclBoCustomerRole.removeRight(AclObjectType.PROPERTY, "priceType", AclPermission.VISIBLE);
              aclBoCustomerRole.removeRight(AclObjectType.PROPERTY, "priceListType", AclPermission.VISIBLE);
          }
          if (hasPayerRole === false) {
              var aclBoPayerRole = me.getBoPayerRole().getACL();
      
              aclBoPayerRole.removeRight(AclObjectType.PROPERTY, "overallCreditLimit", AclPermission.VISIBLE);
              aclBoPayerRole.removeRight(AclObjectType.PROPERTY, "creditRating", AclPermission.VISIBLE);
              aclBoPayerRole.removeRight(AclObjectType.PROPERTY, "creditBlock", AclPermission.VISIBLE);
          }
```

## Sample Code for LoOrderItems.GetEAReadOnly

```
if (Utils.isDefined(itemMeta[0])) {
         if ((itemMeta[0].getConsiderDeliveryState() == "1") && (orderItem.getDeliveryState()=="NotAvailable")) {
            acl.removeRight(AclObjectType.OBJECT, "LiOrderItem", AclPermission.EDIT);     
         }
     }
      
    // Set items that are invalidated by merge engine to editable = false
    if (orderItem.getMergeEngine_invalidated() == "1") {
         acl.removeRight(AclObjectType.OBJECT, "LiOrderItem", AclPermission.EDIT);     
     }
```
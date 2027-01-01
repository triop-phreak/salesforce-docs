---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f47983dc2000383325e84c09cc392ae3111004765497381dbcc23d321bd6b36
title: Order Management Users and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fd73df873fec4c502437f63e5dd856eb2e2a457a2e1a8d76ae496802b16b297
description: To access Order Management features, users need the System Administrator profile or either the Standard Platform User profile or the Identity User profile along with the Salesforce Order Management feature permission set license. Users also require access to the Order Management console app and to any customizations that you implement. Order Management includes some persona-based permission sets that you can use as is or clone and customize.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Order Management Users and Permissions

To access Order Management features, users need the System Administrator profile or either the Standard Platform User profile or the Identity User profile along with the Salesforce Order Management feature permission set license. Users also require access to the Order Management console app and to any customizations that you implement. Order Management includes some persona-based permission sets that you can use as is or clone and customize.

To let users assigned to the Identity User profile access Order Management features, configure the tab setting for the Identity User profile for the Account object to Default On. See [View and Edit Tab Settings in Permission Sets and Profiles](https://help.salesforce.com/s/articleView?id=platform.users_tab_visibility.htm&language=en_US).

## User Access

To view the included permission sets, in the Setup Quick Find box, find and select **Permission Sets**.

| Permission Set | Description |
| --- | --- |
| Order Management Operations Manager (Growth only) | Ability to manage day-to-day Order Management processes. Limited ability to modify open fulfillment orders. |
| Order Management Agent (Growth only) | Standard Order Management user. Can modify an open fulfillment order only by advancing its status through the workflow. |
| Order Management Store Associate (Growth only) | Limited access that allows an in-store associate to process fulfillment orders. |
| Order Management Shopper (Growth only) | Limited access for a service user to allow an external system to make self-service requests. Read-only access to fulfillment orders. |
| Order Management 1Commerce User (Connected Commerce only) | Ability to manage day-to-day Order Management processes, such as canceling, fulfilling, or returning items. |

To use the included permission sets as is, create at least one custom permission set to provide access to the console app and any customizations. Each cloned permission set counts against your org’s limits.

You can organize your permission sets in different ways.

- (Recommended) Use one or more permission sets to provide the Order Management permission set license and persona-based permissions, and one permission set for the console app and any customizations. You can use the included permission sets or create custom permission sets with the Order Management permission set license. Assign one Order Management permission set and the custom permission set to each Order Management user.
- Use multiple Order Management permission sets. You can clone the included permission sets or create custom permission sets with the Order Management permission set license. Add the console app permission and all custom permissions to each set. Assign one of the sets to each Order Management user.
- Use a single permission set for all Order Management users. You can clone one of the included permission sets or create a custom permission set with the Order Management permission set license. Add the console app permission and all custom permissions to the set.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_important.png)

Important If you assign more than one permission set with the Order Management permission set license to a single user, that user consumes multiple Order Management licenses.

For more information, see [Permission Sets](https://help.salesforce.com/articleView?id=platform.perm_sets_overview.htm&language=en_US) and [User Licenses](https://help.salesforce.com/articleView?id=platform.users_understanding_license_types.htm&language=en_US) in Set Up and Maintain Your Salesforce Organization in Salesforce Help.

## Data Protection and Privacy

Data protection and privacy regulations can require you to mask or delete customers’ personal data. However, many fields on Order Management objects that contain personal data are read-only during normal processing. Only users with the System Administrator profile or the Edit Activated Orders permission can modify them. When designing your data protection and privacy policies, be sure to account for this restriction.

For more information, see [Data Protection and Privacy](https://help.salesforce.com/articleView?id=xcloud.data_protection_and_privacy.htm&language=en_US).

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")
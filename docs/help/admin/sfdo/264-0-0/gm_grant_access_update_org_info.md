---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b9124e87f453af33f934f38e6c1843ff2f600487f7954bde269e1542f13ecc9
title: Give Grantseekers Access to Update Account Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_grant_access_update_org_info.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_grant_access_update_org_info.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be89a1ac742b4938dd1215c79030ae5af76735ceeb6bb913b67bc2d73b620065
description: External users, such as grantseekers, can use the Account Update Request to submit information about their organization to your org. When a grantseeker starts a request, they complete a form with important information about their organization, such as their organization’s name, address, and phone number. This information comes back to you through a Case. When the Case is approved by a grantmaker, the request either creates a new Account for the organization or assigns an existing Account to the grantseeker’s Contact record.
products:
  - Nonprofit
release: "264"
---
# Give Grantseekers Access to Update Account Information

External users, such as grantseekers, can use the Account Update Request to submit information about their organization to your org. When a grantseeker starts a request, they complete a form with important information about their organization, such as their organization’s name, address, and phone number. This information comes back to you through a Case. When the Case is approved by a grantmaker, the request either creates a new Account for the organization or assigns an existing Account to the grantseeker’s Contact record.

Learn more about these scenarios in [Learn About Account Update Requests](https://help.salesforce.com/s/articleview?id=sfdo.gm_set_up_acct_update_req.htm).

Grantseekers require additional permissions to use the Account Update Request feature, specifically on the Account, Case, and Contact objects.

## Account Permissions

Additional Account permissions are required for grantseekers to view and create Account information when requesting an update to their organization information.

**Account Object** **Account Fields**

 
| Permission Name | Enabled |
| --- | --- |
| Read | √ |
| Create | √ |
| Edit |   |
| Delete |   |

Additional field permissions are required if your org wants grantseekers to be able to view and edit their Account Name and Billing Address on the Update Organization Information Request form. These fields are used in the Account Update Request global quick action.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_note.png)

Note Grantseekers also need Read and Edit access to fields added to this global quick action.

  
| Field Label | Read Access | Edit Access |
| --- | --- | --- |
| Account Name | √ | √ |
| Billing Address | √ | √ |

## Case Permissions

Additional Case permissions are required for grantseekers to create a Case when requesting an update to their organization information.

**Case Object** **Case Fields**

 
| Permission Name | Enabled |
| --- | --- |
| Read | √ |
| Create | √ |
| Edit |   |
| Delete |   |

Additional field permissions are required if your org wants grantseekers to be able to view and edit the Description on a Case. This field is used in the Account Update Request Case quick action.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_note.png)

Note Grantseekers also need Read and Edit access to fields added to this global quick action.

  
| Field Label | Read Access | Edit Access |
| --- | --- | --- |
| Description | √ | √ |

## Contact Permissions

Additional Contact permissions are required for grantseekers to create a Case when requesting an update to their organization information.

 
| Permission Name | Enabled |
| --- | --- |
| Read | √ |
| Create |   |
| Edit |   |
| Delete |   |

## Apex Class Permissions

Two new Apex classes are included in Grants Management to give a profile access to use the Update Account Information Request functionality: _CommunityAccountUpdateRequest_ and _InternalAccountUpdateRequest_. 

The Apex class _CommunityAccountUpdateRequest_ is automatically assigned to the Grantseeker Plus Login profile. This allows a site user to view Account data on the Update Organization (Account) Information Request form from a Case.

The Apex class _InternalAccountUpdateRequest_ is automatically assigned to the system administrator profile, but you can assign it to other administrator profiles as needed. This allows a user to view Account data on the Update Organization (Account) Information Request form from a Case as well as process the request.
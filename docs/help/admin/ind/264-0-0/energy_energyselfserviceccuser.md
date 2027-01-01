---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f685749a8f70ff3be2c5089e3d354731d0c491d7b79be1b2f1d1bf0401bb15f
title: EnergySelfServiceCCUser
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_energyselfserviceccuser.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_energyselfserviceccuser.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90e4c02a43c0e99a8990409eb2d46dcbc36ce52c1ae9667b596922be4b4eaa26
description: This permission set provides the required permissions for the Customer Community Logged-in user.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# EnergySelfServiceCCUser

This permission set provides the required permissions for the Customer Community Logged-in user.

## Object Level Access

The table lists the recommended level of access for the objects that are part of the EnergySelfServiceCCUser permission set.

 
| Object | Access |
| --- | --- |
| Account | Read, Update |
| Account Balance | Read |
| Asset | Read, Create, Update |
| Attribute Assignment | Read, Create, Update, Delete |
| Benefit | Read |
| Benefit Type | Read |
| Case | Read, Create, Update |
| Contact | Read, Create, Update |
| Contract | Read, Create, Update |
| Customer Interaction | Read |
| Document | Read |
| Individual Application | Read, Create, Update, Delete |
| Individual | Read, Create, Update |
| Inventory Item | Read |
| Idea | Read, Create |
| Order | Read, Create, Update, Delete |
| Payment Plan | Read |
| Premises | Read |
| Preliminary Application Reference | Read, Create, Update, Delete |
| Pricebook | Read |
| Product | Read |
| Statement | Read, Create, Update, Delete |
| Statement Line Item | Read |
| Service Point | Read |
| Solution | Read |
| Vlocity Action | Read |
| Vlocity Attribute | Read, Create, Update, Delete |
| Vlocity Attribute Category | Read, Create, Update, Delete |
| Vlocity Object or Object Type | Read |
| Work Order | Read, Create, Update |

## User Permissions

In addition to object-level access, these app and system permissions are part of EnergySelfServiceCCUser:

 
| User Permission | Description |
| --- | --- |
| Run Flows | In this org, run any active flow. In Experience Builder sites, run any active flow that’s distributed with the Flow Lightning component. |
| Create and Own New Chatter Groups | Create and own new Chatter groups. |
| Knowledge One | Replaces the Articles tab with the Knowledge tab. |
| Select Files from Salesforce | Selecting a Salesforce file is an option when attaching a file. |
| OmniStudioRuntimeCC | Enables consumers and partners to execute OmniScripts, DRs, Cards through a Community or off platform. |
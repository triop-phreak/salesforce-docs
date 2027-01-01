---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c36fa52fe6cc2165a505cb58b1d366c42f75d243af6ac1662976d55540c908a
title: Permissions for Context Service Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/context_service_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.context_service_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8abc586abcc71519977726bf797c1fe4281b9c37c73076804760357cfee9ad58
description: You can create and manage context definitions easily and efficiently by using permission set licenses assigned to your users. Permissions are added to specific user personas to complete work assigned to their role. System admin users have default access to Context Service without requiring any specific permission set licenses.
products:
  - Manufacturing
release: "264"
---
# Permissions for Context Service Users

You can create and manage context definitions easily and efficiently by using permission set licenses assigned to your users. Permissions are added to specific user personas to complete work assigned to their role. System admin users have default access to Context Service without requiring any specific permission set licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

  
| PERMISSION SET LICENSE NAME | DESCRIPTION | PERSONAS |
| --- | --- | --- |
| Context Service Admin | Lets admins create and manage all context service objects and context definitions. | Context Service Admin |
| Context Service Runtime | Grants read access for context definitions and read and write access to all context present in the cache. | Context Service Run Time User |

To view the count of Context Service permission set licenses that are available in your org, in Setup, go to **Company Information**.

If you need more permission set licenses besides the ones that the Context Service license enabled in your org provides, contact your Salesforce account executive.
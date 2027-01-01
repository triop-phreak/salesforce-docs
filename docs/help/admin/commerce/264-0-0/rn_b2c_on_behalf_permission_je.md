---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7e3598a7b479080810743cec262197b73abe8f123f79149f0b194691bed08c6
title: Enforce Login_On_Behalf Permission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_on_behalf_permission_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_on_behalf_permission_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f96ed8cc407c631b4ef07132c918ed297e5125e96d48f3c0218f44961e228501
description: The Login_On_Behalf permission is now required for agents to access a storefront on behalf of another user. Previously, agents had access without that permission.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Enforce `Login_On_Behalf` Permission

The `Login_On_Behalf` permission is now required for agents to access a storefront on behalf of another user. Previously, agents had access without that permission.

Why: This permission allows an application, such as a call center, to access storefront data, but restricts access to specific sites. For example, a call center agent with the `Login_On_Behalf` permission can log in to site ABC on behalf of any customer.

How: To set the `Login_on_Behalf` functional permission, select **Business Manager** | **Administration** | **Organization** | **Roles & Permissions**.
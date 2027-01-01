---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82d01f3f630f7023cedc1ff13b39f60217d21984ebd83d4d8cb4556acdd8e606
title: FrameworkUser
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkuser_0.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkuser_0.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd3ee832eb892156a223094e479994d3247395dacf47157390e141f018928a36
description: When you select the FrameworkUser for the BoUser base class, the business object has access to four functions. You can use these functions for edit and access rights based on user roles. The FrameworkUser class is only available via the class from which it’s extended, that is, BoUser.
products:
  - Consumer Goods
release: "264"
---
# FrameworkUser

When you select the FrameworkUser for the BoUser base class, the business object has access to four functions. You can use these functions for edit and access rights based on user roles. The FrameworkUser class is only available via the class from which it’s extended, that is, BoUser.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

- setRoles(roles)
- hasRole(role)
- hasOneRoleIn(roles)
- hasAllRolesIn(roles)

Related topics

- Role-based E&A rights

- **[hasAllRolesIn(roles)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkuser_hasallrolesin.htm&release=264.0.0&type=5)**  
    This function accepts either comma-separated strings or an array of strings. It returns true if you assign all the roles to the user.
- **[hasOneRoleIn(roles)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkuser_hasonerolein.htm&release=264.0.0&type=5)**  
    This function accepts either comma-separated strings or an array of strings. It returns true if you assign at least one role to the user.
- **[hasRole(role)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkuser_hasrole.htm&release=264.0.0&type=5)**  
    This function accepts a role name string and checks whether it is among the known roles of the current application user.
- **[setRoles(roles)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkuser_setroles.htm&release=264.0.0&type=5)**  
    Use this function to store the role names that are available in the input parameter of the framework user object.
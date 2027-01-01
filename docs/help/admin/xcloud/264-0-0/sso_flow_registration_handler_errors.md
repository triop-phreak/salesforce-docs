---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f3c0eca90950e345ba0b6f1c3fbdb46fdaf09c4bbf3f146bf6c5e985791e563
title: Troubleshoot an Authentication Provider User Registration Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_flow_registration_handler_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_flow_registration_handler_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 546bae6f64d407222e8a51f477991379a4aed34eafaaee98c383b68de93f552c
description: When you use a flow for authentication provider user registration, there are some errors that are revealed only when you run the flow. Learn how to update your flow based on execution errors.
products:
  - Security
release: "264"
---
# Troubleshoot an Authentication Provider User Registration Flow

When you use a flow for authentication provider user registration, there are some errors that are revealed only when you run the flow. Learn how to update your flow based on execution errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

After you configure a flow for user registration, always test your flow extensively to confirm that it creates and updates users as expected. To test your flow, log in as a new user and as an existing user. After you authenticate with the identity provider, Salesforce redirects your browser. If there's an error executing the flow, the UI displays an error message. You can also find the error message in the URL.

These are some common error scenarios that you can encounter. These descriptions use variables names from the Authentication Provider User Registration template, which can be different from your flow if you renamed variables.

  
| Error Message | Error Cause | Resolution |
| --- | --- | --- |
| ERROR\_EXECUTING\_FLOW: User ID output variable does not match user ID from TPAL | If the flow assigns the user ID for a linked user (a user with a ThirdPartyAccountLink) to an output variable, you get this error if the user ID doesn't match the user's ID from the ThirdPartyAccountLink. | Check any actions that assign the user ID to an output variable for a linked user. Set the existingUserIdFromTpal as the value of the userIdOutput variable. |
| ERROR\_EXECUTING\_FLOW: Permission set not found | When trying to add or remove a permission set, the flow wasn't able to find the permission set API name. | Check any assignments that add or remove permission sets. Check the permission set names as specified in your flow and compare them to the API names for permission sets that are specified in your org. Update the API names or create permission sets as necessary. |
| ERROR\_EXECUTING\_FLOW: Cannot remove permission set from new user | The assignment element to manage permission sets for a new user includes one or more permissionSetsToRemove variables. | Check any assignments that assign permission sets to a new user. Make sure that these assignments don't reference permissionSetsToRemove. |
| ERROR\_EXECUTING\_FLOW: Could not add permission set | There was an unknown error when adding the permission set to a new user. This error can sometimes happen when the permission set is associated with a specific license that the user doesn't have. | Check the user profile and permission set and confirm that the licenses match. Try running the flow again. Try creating and referencing different permission sets in your assignment elements. If you get stuck, contact Salesforce Customer Support. |
| ERROR\_EXECUTING\_FLOW: Execution user cannot run flow | The execution user specified in the authentication provider definition doesn't have permission to manage the flow. | Check the authentication provider definition and make sure that the execution user specified there has the Manage Users permission. |
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc679bda68b73aa67880331eb0396616ef9accb785b3b86bb6605ead85f03ff6
title: Impact of Custom Permissions on Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_using_custom_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_using_custom_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c979680754f209ad9c671920159b4867fc048ac2a5900af8731b0cf78545ae6
description: Custom permissions in Data 360 play a key role in determining how a policy is applied. You can assign them to users through custom permission sets or profiles to act as user attributes within the policy builder.
products:
  - Data 360
release: "264"
---
# Impact of Custom Permissions on Policies

Custom permissions in Data 360 play a key role in determining how a policy is applied. You can assign them to users through custom permission sets or profiles to act as user attributes within the policy builder.

When defining an access policy, you select one or more custom permissions in the User tab. These permissions indicate which users the policy should apply to or explicitly exclude.

- You can specify multiple custom permissions in the same policy.
- For the policy to be effective, a user must have at least one of the listed custom permissions.
- Attribute-based access control policies are applied to users based on the custom permissions assigned to them.
- You can add custom permissions only to custom permission sets. Standard permission sets and their clones don’t support custom permissions.

#### See Also

- [_Salesforce Help_: Custom Permission Sets in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions_custom.htm&type=5&language=en_US)
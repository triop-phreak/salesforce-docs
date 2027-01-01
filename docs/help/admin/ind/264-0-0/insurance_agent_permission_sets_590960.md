---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f424e75ff617456396d52d661a8f2057214f0b32692f9c6100e66053acb3394d
title: Agent Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_agent_permission_sets_590960.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_agent_permission_sets_590960.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7d39af3bf2c43da6893ace672f4affc0258bc0006e4d39a2138e33c4819fd01
description: Give your agents access to just what they need to complete their jobs with Agent Permission Sets.
products:
  - Insurance
release: "264"
---
# Agent Permission Sets

Give your agents access to just what they need to complete their jobs with Agent Permission Sets.

An agent is a partner user who creates, reviews, and revises quotes, and issues and modifies policies for their customers. But an agent doesn't need access to everything in your org. Agents really only need access to a few objects, and to only certain fields on those objects. We've created permission sets that you can assign to agents to give them access only to the information they need to help their customers succeed—and nothing else.

## What Can an Agent Do?

What an agent can do depends on which permission set you assign to them. We created eight permission sets with agents in mind so that you can quickly and easily grant just the right access to your agents. Some permission sets provide read-only access, while others grant the ability to create and edit records.

After you have assigned agent permission sets that grants create and edit access to an agent, they can:

- Create and edit opportunities associated with their parent account.
- Create quotes for their customers.
- Edit quotes and create quote versions to help their customer get exactly the coverage they are looking for.
- Issue policies from quotes and modify existing policies.

## Types of Agent Permission Sets

We've created agent permission sets for you. Each permission set grants a different level of access to a different set of objects and fields.

- Insurance Create/Update Policy Permission Set
- Insurance Create/Update Quote Permission Set
- Insurance View Policy Permission Set
- Insurance View Quote Permission Set
- Insurance Create/Update Census Data Permission Set
- Insurance Create/Update Enrollment Permission Set
- Insurance View Census Data Permission Set
- Insurance View Enrollment Permission Set
- Insurance View Group Census Quote Permission Set
- Insurance View Group Census Data Permission Set
- Insurance Create/Update Group Census Quote Permission Set
- Insurance Create/Update Group Census Data Permission Set

These permission sets just cover the basics. You can modify any of these permission sets to meet the needs of your agents. Read [User Permissions and Access](https://developer.salesforce.com/docs/atlas.en-us.securityimplguide.meta/securityimplguide/permissions_about_users_access.htm) to learn how.

## Next Steps

Ready to assign Agent permission sets to your users? Learn how to assign permission sets [here](https://developer.salesforce.com/docs/atlas.en-us.securityimplguide.meta/securityimplguide/perm_sets_manage_assignments.htm).

## See Also

- [Permission Sets](https://help.salesforce.com/articleview?id=platform.perm_sets_overview.htm&type=5)
- [Manage Permission Set Assignments](https://developer.salesforce.com/docs/atlas.en-us.securityimplguide.meta/securityimplguide/perm_sets_manage_assignments.htm)
- [Create Sharing Rules for Rating Procedure Components](https://help.salesforce.com/s/articleView?id=ind.insurance_rating_sharing_rules.htm&release=264.0.0&type=5 "If you use calculation procedures or expression sets in product ratings, ensure that quoting works for partner users who issue quotes using the Broker Portal. Create sharing rules that give partner users read-only access to the objects used by rating procedures.")

- **[Insurance Create/Update Census Data Permission Set](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_create_update_census_data_permission_set_591020.htm&release=264.0.0&type=5)**  
    Give your agents access to just what they need to create and update census data.
- **[Insurance Create/Update Enrollment Permission Set](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_create_update_enrollment_permission_set_591809.htm&release=264.0.0&type=5)**  
    Give your agents access to just what they need to create and update enrollment information.
- **[Insurance Create/Update Policy Permission Set](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_create_update_policy_permission_set_592472.htm&release=264.0.0&type=5)**  
    Give your agents access to just what they need to create and update insurance policies.
- **[Insurance Create/Update Quote Permission Set](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_create_update_quote_permission_set_593987.htm&release=264.0.0&type=5)**  
    Give your agents access to just what they need to create and update quotes with the Insurance Create/Update Quote permission set.
- **[Insurance View Census Data Permission Set](https://help.salesforce.com/s/articleView?id=ind.insurance_view_census_data_permission_set_595153.htm&release=264.0.0&type=5)**  
    Give your agents access to just what they need to view census data.
- **[Insurance View Policy Permission Set](https://help.salesforce.com/s/articleView?id=ind.insurance_view_policy_permission_set__596084.htm&release=264.0.0&type=5)**  
    Give your agents access to just what they need to view insurance policies.
- **[Insurance View Enrollment Permission Set](https://help.salesforce.com/s/articleView?id=ind.insurance_view_enrollment_permission_set_595693.htm&release=264.0.0&type=5)**  
    Give your agents access to just what they need to view enrollment information.
- **[Insurance View Quote Permission Set](https://help.salesforce.com/s/articleView?id=ind.insurance_view_quote_permission_set_596948.htm&release=264.0.0&type=5)**  
    Give your agents access to view quotes with the Insurance View Quote permission set.
- **[Insurance View Group Census Quote Permission Set](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_view_group_census_quote_permission_set.htm&release=264.0.0&type=5)**  
    Give your agents access to view group census quotes.
- **[Insurance View Group Census Data Permission Set](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_view_group_census_data_permission_set.htm&release=264.0.0&type=5)**  
    Give your agents access to just what they need to view group census data.
- **[Insurance Create/Update Group Census Quote Permission Set](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_create_update_group_census_quote_permission_set.htm&release=264.0.0&type=5)**  
    Give your agents access to just what they need to create and update group census quotes.
- **[Insurance Create/Update Group Census Data Permission Set](https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_create_update_group_census_data_permission_set.htm&release=264.0.0&type=5)**  
    Give your agents access to just what they need to create and update group census data.
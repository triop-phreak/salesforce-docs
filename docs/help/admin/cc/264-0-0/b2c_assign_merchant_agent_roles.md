---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c14db4ede456ff50c056fdb13a69db924c37416f9d7af883785aeb7be41ff8ab
title: Assign Merchant Agent Roles and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_assign_merchant_agent_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_assign_merchant_agent_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7b96dd95c39980b3f7f1d9e691f28975d0df682a8546d2b9f7f9abf9ebfaa71
description: In B2C Commerce Business Manager, configure user roles and permissions that can access the B2C Merchant Agent features. The feature requires a single permission, BM_Agentforce_Org, which is assignable to any role.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Assign Merchant Agent Roles and Permissions

In B2C Commerce Business Manager, configure user roles and permissions that can access the B2C Merchant Agent features. The feature requires a single permission, **BM\_Agentforce\_Org**, which is assignable to any role.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Create a specific role, such as Merchant Agent User, and assign it only to users who rely on Agentforce capabilities. Limiting who has the user role follows the least-privilege security model, and makes auditing Agentforce access easier.

1. In Business Manager, go to **Administration** | **Organization** | **Roles & Permissions**.
2. Create a role or select an existing role to grant Merchant Agent access.
3. (Optional) Provide a descriptive name for the role, such as Merchant Agent User, and click **Apply**.
4. Select the **Functional Permissions** tab, and in the Select Context window, select **Organization**, then click **Apply**.
5. Find and select **BM\_Agentforce\_Org**.
6. Click **Update**.
7. Assign the new role to users.
    1. Click the **Users** tab, and then click **Assign**.
    2. Select the user to grant access, and click **Assign**.

#### See Also

- [Test the Merchant Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_test_merchant_agent.htm&release=264.0.0&type=5 "After completing the B2C Commerce Merchant Agent setup process, test the setup. Use the agent to create a boost rule with a natural-language prompt.")
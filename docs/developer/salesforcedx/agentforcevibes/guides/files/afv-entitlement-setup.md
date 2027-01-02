---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: badf006a2e986909b64747a8b9fc249165c5a890e98aeb1cb8ee620e2fdb4897
title: Assign Licenses for Agentforce Vibes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-entitlement-setup.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-entitlement-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e42843bddfb11d40a0067293ba44a391f3184a860d1fbeb1efb97244e31f61a
products:
  - Agentforce
---
# Assign Licenses for Agentforce Vibes

As an admin or sandbox user with admin permissions, you control whether users in your org can access Agentforce Vibes. In a sandbox, you can typically assign licenses and permission sets to yourself if the sandbox has the required licenses from the production org. Access requires a chain of three things to be in place for each user: Einstein enabled, a permission set license (PSL) assigned, and a permission set assigned. A user only gets access when all are present.

## Billing Models

Agentforce Vibes offers metered and unmetered access. Set up Flex Credit access before configuring unmetered access.

- **Metered access.** Salesforce bills metered requests using Flex Credits. Users with metered access can select Flex-only models.
- **Unmetered access.** Users can select included and premium models. Premium model usage counts toward each user's monthly allowance.

To switch a user to metered access, unassign the custom permission set that grants unmetered access. Keep the **Agentforce Developer and Admin Tools** permission set assigned so the user retains Flex Credit access.

**note:** When users reach their monthly premium-model limit, they can continue with an included model. To use Flex Credits, an admin must switch them to metered access.


## Before You Start

You need:

- Salesforce admin access to the org you're configuring.
- A qualifying SKU provisioned by your Salesforce account team (see the requirements for each setup).
- The list of users who need access.
- Agentforce Vibes enabled.
- Einstein enabled.

## Set Up Flex Credit Access

To set up Flex Credit access, your org must have one of these Foundation Entitlement SKUs:

- Salesforce Foundations—Entitlements—Flex Credits
- Salesforce Foundations—Entitlements—Flex Credits—OEM
- Salesforce Foundations—Entitlements—Flex Credits—VAR
- Flex—Entitlements—Agentforce 1 Edition
- Flex - Entitlements - Agentforce 1 Edition - LP
- Salesforce Foundations - Entitlements - Conversations
- Salesforce Foundations - Entitlements - Conversations - LP
- Salesforce Foundations - Entitlements - Flex Credits - LP
- Salesforce Foundations - Entitlements - Flex Credits - OEM - LP

These SKUs cost nothing extra, include Flex Credits, and you can self-provision them. If you aren't sure which SKU your org has, contact your Salesforce account executive.

Now, complete these steps for all users:

1. [Confirm That Your PSL is Provisioned](#confirm-that-your-psl-is-provisioned)
2. [Assign the Permission Set](#assign-the-permission-set)

### Confirm That Your PSL Is Provisioned

Go to **Setup > Company Information> Permission Set Licenses** and verify that **Agentforce Platform Developer and Admin** appears in the list.

If it's missing, your org doesn't have a qualifying SKU yet. Contact your Salesforce account executive and ask them to provision one of the Foundation Entitlement SKUs listed earlier. There's nothing that you can do in-product until the PSL appears.

### Assign the Permission Set

1. In Setup, enter `Permission Sets` in the Quick Find box, then select **Permission Sets**.
2. Select **Agentforce Developer and Admin Tools**.
3. Select **Manage Assignments > Add Assignments**.
4. Select the users who need Agentforce Vibes and confirm the assignment.
5. The permission set license and permission set are both now assigned to the users.

**Flex setup is Complete.** Users now have access to Agentforce Vibes, billed via Flex Credits. Stop here if Flex access is all you need.

## Add Unmetered Access

**important:** Flex setup is a prerequisite, not an automatic billing fallback. When you exhaust the included monthly token allocation, Agentforce Vibes doesn't automatically switch to Flex Credit billing.

To set up unmetered access, your org must have the **Agentforce 360 Platform—Developer and Admin Tools** or **Agentic Builder Tools** SKU. Purchasing this SKU automatically provisions the Foundation Entitlement (Flex) SKU as well, so if you're starting fresh, you can purchase only this SKU.

If you aren't sure whether your org has this SKU, contact your Salesforce account executive.

Now, complete these steps for all users:

1. [Confirm that Your Unmetered PSL Is Provisioned](#confirm-that-your-unmetered-psl-is-provisioned)
2. [Confirm the Flex Permission Set Assignment](#confirm-the-flex-permission-set-assignment)
3. [Create the Custom Unmetered Permission Set](#create-the-custom-unmetered-permission-set)
4. [Add the Unmetered System Permission to the Permission Set](#add-the-unmetered-system-permission-to-the-permission-set)
5. [Assign the Custom Permission Set to Users](#assign-the-custom-permission-set-to-users)

### Confirm that Your Unmetered PSL Is Provisioned

Go to **Setup > Company Information > Permission Set Licenses** and verify that **Unmetered Platform Developer and Admin AI User** appears in the list.

If it's missing, your org doesn't have the unmetered SKU yet. Contact your Salesforce account executive and ask them to provision **Agentforce 360 Platform—Developer and Admin Tools** or **Agentic Builder Tools**. There's nothing that you can do in-product until the PSL appears.

### Confirm the Flex Permission Set Assignment

If that setup is already complete, skip this step. Verify that each user still has **Agentforce Developer and Admin Tools** assigned from the Flex setup.

### Create the Custom Unmetered Permission Set

1. In Setup, enter `Permission Sets` in the Quick Find box, then select **Permission Sets**.
2. Select **New**.
3. Give the permission set a descriptive label (for example, `Unmetered Vibes`).
4. Set **License** to **Unmetered Platform Developer and Admin AI User**.
5. Save.

### Add the Unmetered System Permission to the Permission Set

1. Open the custom permission set you created.
2. Select **System Permissions**, then select **Edit**.
3. In **Find Settings**, enter `unmetered`.
4. Enable the **Provides access to unmetered Agentforce Vibes and AI-powered developer and admin tools** permission.
5. Save.
6. The permission set license and permission set are both now assigned to the users.

### Assign the Custom Permission Set to Users

1. On the custom permission set, select Manage Assignments > Add Assignments.
2. Select the users who need unmetered access.
3. Confirm the assignment.
4. The permission set license and permission set are both now assigned to the users.

**Unmetered setup is complete.** Users can access the unmetered model and the premium model’s included monthly token allocation. Exhausting that allocation doesn’t automatically switch usage to Flex Credits.

## Considerations

- **PSL missing from Setup.** If a PSL doesn't appear in **Setup > Company Information > Permission Set Licenses**, your org doesn't have the required SKU. Contact your Salesforce account executive. For metered access, ask for a Foundation Entitlement SKU. For unmetered access, ask for **Agentforce 360 Platform—Developer and Admin Tools** or **Agentic Builder Tools**.
- **Unmetered requires Flex.** Complete the Flex setup before configuring unmetered access. The entitlement chain is cumulative.
- **Track usage.** Use Digital Wallet to monitor near real-time Flex Credits across your active contracts. See [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

## See Also

- [Usage and Billing for Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-admin-billing.md)
- [Unmetered Agentforce for Platform AppDev permission set license](https://help.salesforce.com/s/articleView?id=platform.users_license_types_psl_unmetered.htm&language=en_US&type=5)
- [Configure Unmetered User Based AI permissions](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&language=en_US&type=5)
- [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US&type=5)
- [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5)
- [Activate Foundations in your account](https://www.salesforce.com/crm/foundations/#activate-foundations)

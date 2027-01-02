---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d60d86adfe33ed8a2966a301db0f46e260ea5ee708bcc65b545e68643ee6fadb
title: Add or Remove User Access in Agentforce Coworker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-setup/agentforce-coworker-manage-user-access.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-manage-user-access.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34996d6c8974953f6eaacefb1834404326b5c76b5de6014b8ae5b769e9db65ac
products:
  - Agentforce
---
# Add or Remove User Access in Agentforce Coworker

As an admin, you control who can use Agentforce Coworker in your org. Turning on Agentforce Coworker doesn't automatically give you access, even if you're an admin, so assign access to yourself too. To make sure you assign the correct permission sets, assign and remove access from the Manage Users section of the Agentforce Coworker setup page, not the main Setup menu.

| REQUIRED EDITIONS, LICENSES, PROFILE, AND PERMISSIONS          |                                                                   |
| :------------------------------------------------------------- | :---------------------------------------------------------------- |
| Available in:                                                  | Enterprise, Unlimited, and Agentforce 1 Editions                  |
| For overall access to Agentforce Coworker:                     | Foundations Flex. Provision and activate Data 360.                |
| To turn on, configure, or grant access to Agentforce Coworker: | System Admin Profile and Agentforce Coworker Admin Permission Set |

## User Permissions and Licenses by License Type

Before granting user access, review this table of permission sets and licenses that each user needs, based on your org's license.

| If Your Org Has...                                                                           | Each User Needs...                                                                                                                                                                                                                                                                                                                                                          |
| :------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Usage-based:** Entitlements of Flex Credits, Einstein Requests, or Data Services Credits   | **Agentforce Coworker User** permission set group                                                                                                                                                                                                                                                                                                                           |
| **Seat-based:** Agentforce Coworker for Enterprise or Unlimited Edition license              | **Agentforce Coworker User** permission set group AND **Agentforce Coworker Unmetered User** permission set                                                                                                                                                                                                                                                                 |
| **Seat-based:** Agentforce 1 Edition or Agentforce for Sales, Service, or Industries license | [**Unmetered User Based AI** permission set license](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&type=5), [**Unmetered User Based AI** permission set](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&type=5), AND **Agentforce Coworker User** permission set group |

## Grant User Access

**important:** If you have Agentforce 1 Edition or Agentforce for Sales, Service, or Industries licenses, assign the Unmetered User Based AI permission set license and permission set to each user. Purchasing the license alone doesn't make usage unmetered. Without these assignments, Agentforce Coworker consumes Flex Credits. For instructions, see [Configure User Permissions for Unmetered Licenses](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&type=5).

1. Review the User Permissions and Licenses by License Type table to confirm which permission sets and licenses your users need.
2. Go to the [Agentforce Coworker Setup page](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-open-setup-page.md).
3. In **Manage Users**, click **Manage**.

   ![Image shows the Manage Users section of the Agentforce Coworker setup page with the Manage button](https://developer.salesforce.com/docs/media/agentforce-coworker-images/af-coworker-manage-users-section-2026-12-10.png)

4. On the **Agentforce Coworker** tab, select the users and click **Assign**.

   ![Image shows the Manage Agentforce Coworker User Access window with the Agentforce Coworker tab selected](https://developer.salesforce.com/docs/media/agentforce-coworker-images/af-coworker-manage-user-access-modal-2026-12-10.png)

5. If you have Agentforce Coworker for Enterprise or Unlimited Edition licenses, go to the **Agentforce Coworker Unmetered User** tab, select the same users, and click **Assign**.
6. Click **Done**.

## Remove User Access

1. From Setup, in the Quick Find box, enter `Users`, and then select **Users**.
2. Select the user.
3. Remove the **Agentforce Coworker User** permission set group and any unmetered permission sets assigned to the user.

## See Also

[Billing Considerations for Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-billing-considerations.html)

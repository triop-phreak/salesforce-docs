---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ba65099c2a01eb60a8414f4ab91d1faf7536593c9c2cd496d03bcecf9e166da5
title: Applying Policies for Managed Omni Gateways and Connected Mode
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.13/gateway-secure-conn.md
canonical_url: https://docs.mulesoft.com/gateway/1.13/gateway-secure-conn
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 875b80e3c8bf323602b9c31b3768b16b74cdc3bd98eb084475ae1830556dd4bb
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.13"
latest: false
---
---
product: Omni Gateway
version: 1.13
---

# Applying Policies for Managed Omni Gateways and Connected Mode

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

For Managed Omni Gateway and Omni Gateway running in Connected Mode, you apply inbound and outbound
policies using **API Manager**. To find the policies provided by Omni Gateway, see
[Inbound Policies Directory](https://docs.mulesoft.com/gateway/1.13/policies-included-directory) and
[Outbound Policies Directory](https://docs.mulesoft.com/gateway/1.13/policies-outbound-directory).

## Apply Inbound Policies

1.  Go to **Anypoint Platform > API Manager**.

2.  From **API Instances** or **Agent and Tool Instances**, click the name of the instance to which
    you want to apply a policy.

3.  From the side navigation panel, click **Policies**.

4.  Click **\+ Add policy**.

5.  Select the policy to apply.

6.  Configure the required parameters.

    For policy configuration parameters, see
    [Inbound Policies Directory](https://docs.mulesoft.com/gateway/1.13/policies-included-directory).

7.  Click **Advanced options** to configure these optional parameters:

    - **Policy label**: A label to identify the policy, specifically for use cases with multiples of
      the same policy.

    - **Policy version**: The version of the policy definition to use.

    - Application conditions: Apply the policy to all incoming requests or requests that match
      specified conditions:

      - **Methods**: The HTTP methods to apply the policy to.

      - **URI template regex**: A URI template regex of which request paths to apply the policy to.

      - **Host**: The host to apply the policy to.

      - **Headers**: A map of headers names and regex values to apply the policy to.

        > [!NOTE] If necessary, use multiples of the same policy to meet all required conditions.

8.  Click **Apply**.

## Apply Outbound Policies

1.  Go to **Anypoint Platform > API Manager**.

2.  From **API Instances** or **Agent and Tool Instances**, click the name of the instance to which
    you want to apply a policy.

3.  From the side navigation panel, click **Policies**.

4.  Click the **Outbound policies** tab.

5.  Click **\+ Add outbound policy**.

6.  Select the **Upstream** to which you want to apply a policy.

7.  If you want to apply the policy to an additional upstream, click **Add upstream** and select the
    additional upstream. Repeat this step for all upstreams to which you want to apply the policy.

8.  Click **Next**.

9.  Select the policy to apply.

10. Configure the required parameters.

    For policy configuration parameters, see
    [Outbound Policies Directory](https://docs.mulesoft.com/gateway/1.13/policies-outbound-directory).

11. Click **Advanced options** to configure these optional parameters:

    - Policy label: A label to identify the policy, specifically for use cases with multiples of the
      same policy.

    - **Policy version**: The version of the policy definition to use.

    - Application conditions: Apply the policy to all incoming requests or requests that match
      specified conditions:

      - **Methods**: The HTTP methods to apply the policy to.

      - **Headers**: A map of headers names and regex values to apply the policy to.

        > [!NOTE] If necessary, use multiples of the same policy to meet all required conditions.

12. Click **Apply**.

## Upgrade a Policy Definition

To upgrade a policy in API Manager:

1.  Go to **Anypoint Platform > API Manager**.

2.  From **API Instances** or **Agent and Tool Instances**, click the name of the instance with the
    policy to upgrade.

3.  From the side navigation panel, click **Policies**.

4.  Click the more options menu (![1%](/mulesoft/current/en-us/gateway/1.13/_images/more-options-menu.png)) of the policy to upgrade, and
    then click **Edit configuration**.

5.  Select the **latest** version for **Policy version**.

6.  Click **Save**.

    > [!NOTE] Updating the policy definition version automatically checks for new implementation
    > versions and updates accordingly.

## Upgrade a Policy Implementation

To upgrade a policy implementation in API Manager:

1.  Go to **Anypoint Platform > API Manager**.

2.  From **API Instances** or **Agent and Tool Instances**, click the name of the instance with the
    policy to upgrade.

3.  From the side navigation panel, click **Policies**.

4.  Click the more options menu (![1%](/mulesoft/current/en-us/gateway/1.13/_images/more-options-menu.png)) of the policy to upgrade, and
    then click **Check for implementation updates**.

5.  If implementation updates are available, click **Update all**.

6.  Click **Ok**.

## See Also

- [Omni Gateway Overview](https://docs.mulesoft.com/gateway/1.13/)

- [Getting Started with Self-Managed Omni Gateway](https://docs.mulesoft.com/gateway/1.13/gateway-getting-started)

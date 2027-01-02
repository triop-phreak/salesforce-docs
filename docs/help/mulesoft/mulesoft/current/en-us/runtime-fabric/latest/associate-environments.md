---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c391a285fc16c8d2dc80bd78c31fee3d12b7b4330ae694002bf90042878f6d7b
title: Associating Business Groups and Environments to Runtime Fabric
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/runtime-fabric/latest/associate-environments.md
canonical_url: https://docs.mulesoft.com/runtime-fabric/latest/associate-environments
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0cb27fc88156c0645bef7998853ceef3b10cc5b3179532f0ddc87d601136a465
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "3.0"
latest: true
---
---
product: Runtime Fabric
version: 3.0
is-latest-version: true
---

# Associating Business Groups and Environments to Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Before deploying applications or API gateways to Anypoint Runtime Fabric, you must associate a
Runtime Fabric with one or more Anypoint Platform environments. When deploying a Mule application,
you cannot select a Runtime Fabric as a deployment target until you have performed this step in the
environment where you want to deploy.

> [!NOTE] Runtime Fabric appliance does not support this feature.

## Associate Business Groups

You can share Runtime Fabric with an organization’s business groups. This allows other business
groups to deploy applications to a single Runtime Fabric. To use this feature, the business groups
must fall under the scope of the organization the Runtime Fabric is registered to.

To associate a Runtime Fabric across business groups:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select the **Runtime Fabric** tab on the left sidebar.

3.  Select the Runtime Fabric to manage.

4.  On the **Environments** tab, click **Add business group**.

5.  Select the business groups from the drop-down list:

    - **This business group and its children**

      This option allows you to select either all environments, all sandbox environment or all
      production environments for the selected business group and all its children.

    - **Selected business groups**

      Enter the business group name in the **Add business group** field and select it from the list.
      This option allows you to select specific environments for root organizations as well as it’s
      children.

6.  Click **Save Changes** or **Discard Changes** to discard or confirm the association.

![Runtime Manager UI showing Business Groups dropdown menu with options to select](/mulesoft/current/en-us/runtime-fabric/latest/_images/rtf-associate-business-groups.png)

## Associate Environments

To associate an environment to a Runtime Fabric:

1.  From Anypoint Platform, select **Runtime Manager**.

2.  Select the **Runtime Fabric** section on the left sidebar.

3.  Select the Runtime Fabric based on the name used during installation.

4.  Click the **Environments** tab.

5.  Select the environments from the drop-down list:

    - **All Environment**  
      Associates the Runtime Fabric with all sandbox and production environments in the business
      group and all its children, or in specific child business organizations.

    - **All Sandbox Environments** Associates the Runtime Fabric with only sandbox environments in
      the business group and all its children, or in specific child business organizations.

    - **All Production Environments**

      Associates the Runtime Fabric with only production environments in the business group and all
      its children, or in specific child business organizations.

    - **Select Environments Manually**

      Allows you to associate the Runtime Fabric with specific environments in specific child
      business groups.

      - Check the **Sandbox** or **Production** box to bulk select all sandbox or production
        environments in specific child business organizations.

      - Check the box for each specific subenvironment to individually select the desired
        environments in specific child business organizations.

6.  Click **Save Changes** or **Discard Changes** to discard or confirm the association.

![Runtime Manager UI showing Environments dropdown menu with options to select](/mulesoft/current/en-us/runtime-fabric/latest/_images/rtf-associate-environments.png)

### Production Environments

When selecting a production environment, a dialog is displayed that verifies Runtime Fabric has been
configured to operate in a production setting. This includes proper hardware configuration, log
forwarding, alerting, and possible failure modes.

If your Runtime Fabric is running with an unsupported configuration or does not meet the
requirements for a production environment, one of the following messages is displayed:

- `This Runtime Fabric is not supported for any workloads. Learn more.`

- `This Runtime Fabric is suitable for non-production workloads only. Learn more.`

Refer to [Installing Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/install-index) for additional information.

Proper configuration must be complete before operating and deploying production applications on
Runtime Fabric.

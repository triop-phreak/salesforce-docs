---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f298b67b33b4d9ac7cb1549f3f2ba082d818f17c6bba0dd80f3cecd4c9184d2a
title: Manage CloudHub-Specific Settings
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub/managing-cloudhub-specific-settings.md
canonical_url: https://docs.mulesoft.com/cloudhub/managing-cloudhub-specific-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4d828928baeda697eb792ae99c164527e7e9a785fb0b69c0090c4d3b2186ec79
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
---
product: CloudHub
---

# Manage CloudHub-Specific Settings

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This document describes Anypoint Platform settings relevant to applications deployed to CloudHub.

Manage these settings from the [**Access Management**](https://docs.mulesoft.com/access-management/) in your Anypoint
Platform.

> [!NOTE] Your account must have the role **Cloudhub administrator** or **Organization
> Administrator** to edit access management settings.

## Manage Regions

If Global Deployment is enabled on your account, you can also set the default region. The region
auto-populates in the deployment screen settings for all applications deployed by users in your
organization, and it can be adjusted at the application level if necessary for individual
deployments.

Access this menu by clicking the gear icon next to your user name at the top of the screen and then
picking the **CloudHub** link, under **Settings** in the left menu.

![GearGeneral](/mulesoft/current/en-us/cloudhub/_images/geargeneral.png)

> [!NOTE] If you don’t currently have Global Deployment enabled on your account but would like it,
> please contact your MuleSoft account manager.

See [Regional Services](https://docs.mulesoft.com/cloudhub/cloudhub-networking-guide#regional-services) for a list of available
regions.

## CloudHub Subscription

When you first sign up for CloudHub, you’re automatically added to the Free plan (subscription
level). To upgrade to a paid plan, please contact your MuleSoft account manager.

To see your subscription level and usage, click the gear icon at the top of the screen and click
**Subscription**:

![Subscription](/mulesoft/current/en-us/cloudhub/_images/subscription.png)

The following **Subscription** example shows the use of 13.1 of possible 20 vCores in the Production
environment and 2 of 20 vCores in use in the Sandbox environment:

![SubscriptionLevel](/mulesoft/current/en-us/cloudhub/_images/subscriptionlevel.png)

> [!IMPORTANT] The number of workers is not the same as the number of applications. For more
> information about worker sizing, see [High Availability](https://docs.mulesoft.com/cloudhub/cloudhub-fabric) and
> [CloudHub Workers](https://docs.mulesoft.com/cloudhub/cloudhub-architecture#cloudhub-workers).

Only running applications count for vCores processing usage. `Stopped` applications do not consume
vCore availability.

## Changing Your Plan

To change your plan, you can contact your account representative or your Customer Success Manager.

## See Also

- [Environments](https://docs.mulesoft.com/access-management/environments)

- [Deploy to CloudHub](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub)

- [CloudHub Plans and Pricing](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/mulesoft-cloud-offerings-SLA-forSalesforce-uMSA.pdf)

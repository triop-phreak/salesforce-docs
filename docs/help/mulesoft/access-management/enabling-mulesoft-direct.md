---
product: Access Management
version: master
---

# Enabling MuleSoft Direct in Anypoint Platform

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Enable MuleSoft Direct in Anypoint Platform so Salesforce administrators can discover and deploy
pre-built integrations directly from the connected Salesforce organization. Organization
administrators configure this after establishing a tenant relationship between Anypoint Platform and
Salesforce.

An integration is a prebuilt app or a configurable example that simplifies business workflow
implementation by allowing external systems to integrate with Salesforce Cloud apps. An integration
can depend on several other apps required to complete a business use case.

## Before You Begin

Before enabling MuleSoft Direct in your Anypoint Platform organization, you must:

- Have the root Organization Administrator permission and role.

- Have administrative access to the connected Salesforce organization.

- [Establish a tenant relationship](connecting-salesforce-orgs) between your Anypoint Platform
  organization and a trusted Salesforce organization.

## Enable MuleSoft Direct in Anypoint Platform

After you establish a tenant relationship between your Anypoint Platform organization and a trusted
Salesforce organization, the Anypoint Platform organization administrator enables MuleSoft Direct in
Anypoint Platform.

1.  Sign in to Anypoint Platform using an account that has the Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](_images/gear.svg) menu.

3.  Select **Salesforce**.

4.  In the section for the connected Salesforce organization to enable MuleSoft Direct for, select
    **Enable**.

5.  Select **Continue**.

6.  Select the business groups to enable MuleSoft Direct integrations for, and then select **Save
    settings**.

## Access MuleSoft Direct in Salesforce Setup

After MuleSoft Direct is enabled in Anypoint Platform, the Salesforce organization administrator can
view and deploy available integration assets to the Salesforce organization.

1.  The Salesforce organization administrator navigates to **Setup > MuleSoft > MuleSoft Direct**.

2.  Select **Get Started**.

3.  Accept the terms and conditions, and select **Save**.

### Deploy Integration Assets

When you deploy an integration asset, an application instance is created and shown in **App
instances** for the integration asset.

For information about enabling and deploying assets from the Salesforce org, see
[Enabling Integrations](https://help.salesforce.com/s/articleView?id=ind.enable_integration_assets.htm&type=5).

## Delete an App Instance

Remove an app instance that you no longer need from your Salesforce org and Anypoint Runtime
Manager.

1.  Navigate to **Setup > MuleSoft > MuleSoft Direct**.

2.  Select the integration asset to delete.

3.  In **App instances**, select the app instance to delete.

4.  Select the down arrow, and then select **Delete Instance**.

5.  Select **Delete**.

## See Also

- [Connecting a Trusted Salesforce Organization to Anypoint Platform](connecting-salesforce-orgs)

- [Delete an Integration Instance](https://help.salesforce.com/s/articleView?id=ind.industry_integration_delete_integration.htm&type=5)

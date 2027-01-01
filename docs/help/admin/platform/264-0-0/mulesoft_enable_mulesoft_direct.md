---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de334f2ed791c71cc404154b48997c946cc2a0e65448e7da8adb8aa51154588b
title: Enable MuleSoft Direct
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/mulesoft_enable_mulesoft_direct.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.mulesoft_enable_mulesoft_direct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8994bcdfb25859db15813678aa31768281ab69b2e7472c00346d5ab42258345b
description: Let Salesforce admins discover and deploy pre-built MuleSoft Direct integrations directly from Salesforce.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Enable MuleSoft Direct

Let Salesforce admins discover and deploy pre-built MuleSoft Direct integrations directly from Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d217725e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d217725e72 ">To enable MuleSoft Direct in MuleSoft Anypoint Platform:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d217725e72 ">MuleSoft Anypoint Platform root Organization Administrator permission and role</td>

          </tr>
        </tbody>
      </table>

A MuleSoft Direct integration is a prebuilt app or a configurable example. Integrations simplify the business workflow implementation by allowing external systems to easily integrate with the Salesforce Cloud apps. An integration can depend on several other apps that are necessary to complete a business use case.

## Enable MuleSoft Direct in Anypoint Platform

The Anypoint Platform organization administrator enables MuleSoft Direct in Anypoint Platform

1. Make sure your Anypoint Platform and Salesforce orgs are connected through a trusted tenant relationship. See [Manage Your MuleSoft Anypoint Platform Connections](https://help.salesforce.com/s/articleView?id=platform.mulesoft_manage_your_anypoint_platform_connection.htm&release=264.0.0&type=5 "Enable cross-platform features between Salesforce and Anypoint Platform by establishing a tenant relationship.").
2. Sign in to Anypoint Platform using an account that has the root Organization Administrator permission.
3. In the navigation bar or the main Anypoint Platform page, click **Access Management**.
4. Select **Salesforce**.
5. In the section for the connected Salesforce organization to enable MuleSoft Direct for, select **Enable**.
6. Select **Continue**.
7. Select the business groups to enable MuleSoft Direct integrations for, and then select **Save settings**.

## Access MuleSoft Direct in Salesforce Setup

After MuleSoft Direct is enabled in Anypoint Platform, the Salesforce organization administrator can view and deploy available integration assets to the Salesforce organization.

1. From Setup, in the Quick Find box, enter MuleSoft, and then select **MuleSoft**.
2. Select **MuleSoft Direct**.
3. Select **Get Started**.
4. Accept the terms and conditions, and select **Save**.

## Deploy Integration Assets

When you deploy an integration asset, an application instance is created and shown in App instances for the integration asset.

For information about enabling and deploying assets from the Salesforce org, see [Enabling Integrations](https://help.salesforce.com/s/articleView?id=ind.enable_integration_assets.htm&language=en_US).

## Delete an App Instance

Remove an app instance that you no longer need from your Salesforce org and Anypoint Runtime Manager.

1. From Setup, in the Quick Find box, enter MuleSoft, and then select **MuleSoft**.
2. Select **MuleSoft Direct**.
3. Select the integration asset to delete.
4. Click the down arrow, and then select **Delete Instance**.
5. Select **Delete**.
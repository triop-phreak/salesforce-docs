---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df3a5fe96f4f65f343f29574c095edfe757dc483c1fdf0f0f36d349c65a4ea24
title: Pre-Installation Tasks for Consumer Goods Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_install_managed_packages_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_install_managed_packages_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d047ce58520b4545fceccd3dfcfa0b49986f3da7169235081c4c95a41cd45b3
description: Before you install the managed packages, enable Translation Workbench, Retail Execution, and Apex Approval Lock.
products:
  - Consumer Goods
release: "264"
---
# Pre-Installation Tasks for Consumer Goods Managed Packages

Before you install the managed packages, enable Translation Workbench, Retail Execution, and Apex Approval Lock.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note

The Consumer Goods Cloud managed packages are part of the Enhanced Model.

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Assign Permission Sets to Consumer Goods Managed Package Users](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_offline_app_permsets.htm&release=264.0.0&type=5 "Give users access to specific features and functions without altering the existing profiles of the users.")

## Enable Retail Execution for Enhanced Model

To schedule and assign visits to your field reps, enable Retail Execution in Salesforce.

1. From Setup, enter Retail Execution in the Quick Find box.
2. Select **Retail Execution Setting** under Feature Settings.
3. Enable the toggle for Retail Execution.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note Turn on the Retail Execution setting to automatically turn on Retail Execution features in Salesforce Go. Or, turn on the features in Salesforce Go to automatically turn on this setting. See [Manage Consumer Goods Cloud Features in One Place](https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_salesforce_go.htm&language=en_US).

#### See Also

- [Enable Features for Your Org](https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_enable_features.htm&type=5&language=en_US)

## Assign Sharing Settings For Assortments

To make Assortments accessible to users, update the sharing settings from Setup.

1. From Setup, enter Sharing Settings in the Quick Find box and then select **Sharing Settings**.
2. Click **Edit**.
3. For the Assortment object, set the default internal access to **Public Read Only**.
4. Save your changes.

## Enable Account Teams for Retail Execution

Multiple managers can access account teams and edit the account and respective data. Account Teams help multiple users to better collaborate on accounts by defining a role for each team member, setting record-level access individually and viewing teams in list views and reports.

1. From Setup, find and select **Account Teams**.
2. Click **Enable Account Teams**, and then select **Enable Account Teams**.
3. Save your changes.

## Enable Translation Workbench for Consumer Goods

Enable translation, add supported languages, and then allow translators to maintain translations directly through the workbench.

1. From Setup, in the Quick Find box, enter Translation Language Settings, and then select **Translation Language Settings**.
2. Click **Enable**.
3. If there are no added languages, click **Add**, and then under Select Language, add the relevant language.
4. Under Identify Translators for this Language, from Available List, add the user translator to the Selected List.
5. Activate the translation, and then save your changes.
    
    Activate a language to show picklist values in that language. If a language is not activated, the system shows the master picklist values.

#### See Also

- [Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.workbench.htm&type=5&language=en_US)

## Enable Adding or Removing Apex Approval Process Locks

Enable record locking and unlocking in process automation settings to add or remove approval process locks by using Apex.

1. From Setup, in the Quick Find box, enter Process Automation Settings, and then select **Process Automation Settings**.
2. Select **Enable record locking and unlocking in Apex**, and then save your changes.

## Configure Apex Settings for Non-Certified Package Deployment

To download non-certified packages, configure the Apex settings.

1. From Setup, in the Quick Find box, enter Apex Settings, and then select **Apex Settings**.
2. Select **Deploy Metadata from Non-Certified Package Versions via Apex**, and then save your changes.

## Create User Profiles for Consumer Goods Cloud

Profiles define how users access objects and data and determine the actions that the users can perform while using the app. Create and map specific user profiles to permission sets and field-level security settings during the app installation.

- Clone a user profile such as Standard User and create a user profile. Assign the Salesforce license to every user profile.
- If you started to use the Consumer Goods Cloud Managed package in Summer’24, create the CGCloud\_User\_Profile\_Standard user profile. Assign this profile to the users that handle day-to-day retail activities. The CGCloud\_User\_Profile\_Standard has the page layouts and default record type settings.
    
    If you started to use the Consumer Goods Cloud Managed package before Summer ’24, you can continue to use your existing user profiles. However, we recommend that you create the CGCloud\_User\_Profile\_Standard and assign relevant permission sets to this profile. When you migrate to this new profile, you must ensure that any changes to the existing profile and permission sets along with the page layouts and default record assignments from the old profile are done manually to the new profile. Use the CGCloud\_User\_Profile\_Standard profile and the relevant permission sets to eliminate the need to manage permission sets every time you upgrade the CG Cloud managed package.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_tip.png)
    
    Tip Until you test your setup with the CGCloud\_User\_Profile\_Standard profile, retain the CGCloud\_User\_Profile as is.
- To use the Consumer Goods Cloud Mobile Sync package, create CGCloud\_Basic\_Sync\_Admin\_Profile. Configure the profile for users that monitor sync, view sync configuration settings and mobile settings, manage deployment of mobile packages, and configure mobile themes and sync messages.
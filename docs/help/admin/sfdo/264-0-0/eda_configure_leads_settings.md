---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f887de94191234e5871f936c1b65eaecba06fd9f8ef234846979b4cb4cebd30
title: Configure Leads Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_configure_leads_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_leads_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c70f3ca2db720217fb6478ec4bbfe2f822ec75f69426c7e222bb7adc423267d
description: Customize the Lead object for use in your educational institution.
products:
  - Education
release: "264"
---
# Configure Leads Settings

Customize the Lead object for use in your educational institution.

- **[Configure Lead for EDA](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_leads_settings.htm&release=264.0.0&type=5)**  
    Lead is a sales-focused standard object, which means your institution is not likely to use all of its available fields. To minimize potential confusion, we recommend that you update your security settings, navigation, and various layouts to reference only the Lead fields you need for EDA.
- **[Configure Accounts Created During Lead Conversion](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_leads_settings.htm&release=264.0.0&type=5)**  
    When you convert a Lead to a Contact, EDA automatically creates a container Account record for the Contact using the record type you specify. However, the name of the created Account depends on these Account Model settings in EDA Settings.

## Configure Lead for EDA

Lead is a sales-focused standard object, which means your institution is not likely to use all of its available fields. To minimize potential confusion, we recommend that you update your security settings, navigation, and various layouts to reference only the Lead fields you need for EDA.

While making these changes, also ensure that any staff who convert Leads have the appropriate Account record type assignments. And, for future use with assignment rules and Lead processes, consider creating custom Lead Status picklist values that align with your institution's recruiting process.

The Lead Settings page in Setup controls some of the basic behaviors and conversion settings for your org. We recommend these settings.

Lead Queue Settings

Specify the user or queue that owns the Leads when assignment rules don't apply. You can also select to notify the Lead owner.

Lead Conversion Settings

Select Require Validation for Converted Leads to ensure that these EDA triggers fire when a Lead is converted: ADDR\_Account\_TDTM, ADDR\_Contact\_TDTM, CON\_DoNotContact\_TDTM, CON\_Preferred\_TDTM, and CON\_PreferredPhone\_TDTM. For more information about these triggers, see [Apex Class Descriptions for EDA.](https://help.salesforce.com/s/articleview?id=sfdo.eda_apex_class_descriptions.htm)

Select Hide Opportunity Section of Convert Lead Window if your institution doesn't use Opportunities.

Lead Merge Settings

If your org-wide sharing default for Leads is Public Read/Write/Transfer, select Org-Wide Merge and Delete settings to let users merge and delete Leads.

To track additional information for suspects, create custom fields on the Lead object. Then consider mapping the custom Lead fields to custom fields on Account, Contact, or Opportunity. These mappings are used when you convert Leads. For detailed steps, see [Map Custom Lead Fields for Lead Conversion](https://help.salesforce.com/articleview?id=sales.customize_mapleads.htm&type=5) in Salesforce Help. 

To direct Leads to the right owners, create Lead assignment rules. For example, to assign all Leads whose last names range from A-E to a specific user or queue, go to the Lead Assignment Rules page in Setup. For detailed steps, see [Set Up Assignment Rules](https://help.salesforce.com/articleview?id=service.creating_assignment_rules.htm&type=5) in Salesforce Help. 

Lead processes let you define which Lead Status values apply to specific Lead record types. For example, let's say that Leads from a testing service cycle through different statuses than Leads from a college fair. Most institutions do fine without using Lead processes. If you need them, first update the Lead Status picklist values. Then create a Lead Process and assign it to a Lead Record Type.

We also recommend you review [Things to Know About Leads](https://help.salesforce.com/articleview?id=sales.leads_supplemental.htm&type=5) in Salesforce Help.

## Configure Accounts Created During Lead Conversion

When you convert a Lead to a Contact, EDA automatically creates a container Account record for the Contact using the record type you specify. However, the name of the created Account depends on these Account Model settings in EDA Settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15645e157">Setting</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15645e160">Default Value</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d15645e157 ">Default Account Model </td>

              <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d15645e160 ">Administrative</td>

            </tr>
            <tr class="">
              <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d15645e157 ">Administrative Account Name Format</td>

              <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d15645e160 ">
                <samp>{!LastName} Administrative Account</samp>
              </td>

            </tr>
            <tr class="">
              <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d15645e157 ">Household Account Name Format</td>

              <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d15645e160 ">
                <samp>{!LastName} Household</samp>
              </td>

            </tr>
            <tr class="">
              <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d15645e157 ">Automatically Rename Household Accounts</td>

              <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d15645e160 ">Turned On</td>

            </tr>
            <tr class="">
              <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d15645e157 ">Automatically Rename Lead-Converted Accounts</td>

              <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d15645e160 ">
                <p>Administrative and Household Account</p>
                <p>If you started with EDA version 1.114 (Summer ‘21), the Administrative and Household Account record types are added to the list of selected record types by default.&nbsp;</p>
                <p style="margin-bottom:0;">If you started with an earlier version of EDA, select the record types to use.</p>
              </td>

            </tr>
          </tbody>
        </table>

If a Lead is converted using a record type that is specified in Automatically Rename Lead-Converted Accounts, EDA names the Account as follows.

- When Administrative or Household Account record types are selected, Leads converted using these record types have an Account name that follows the format specified in either Administrative Account Name Format or Household Account Name Format.
- When other Account record types are selected, Leads converted using these record types have an Account name that follows the default EDA Account name format of {!LastName} Account.

If a Lead is converted using a record type that is not specified in Automatically Rename Lead-Converted Accounts, the Account name is based on the Company field on the Lead record, which is standard Salesforce behavior. 

If your org uses Household Account as your Default Account Model, EDA names the Account as follows.

- If Automatically Rename Household Accounts is turned on, Leads converted using the Household Account record type have an Account name that follows the format specified in Household Account Name Format, regardless of whether Household Account is selected in Automatically Rename Lead-Converted Accounts.
- If Automatically Rename Household Accounts is turned off and Automatically Rename Lead-Converted Accounts doesn’t specify Household Account, Leads converted using the Household Account record type have an Account name based on the Company field.
- If Automatically Rename Household Accounts is turned off and Automatically Rename Lead-Converted Accounts does specify Household Account, Leads converted using the Household Account record type have an Account name that follows the format specified in Household Account Name Format.

If a user selects an existing Account when converting a Lead, the Account name doesn’t change.

Now that you understand how Account naming works for converted Leads, update your EDA Settings.

1. From Education Cloud Settings, under Education Data Architecture, click **Settings**. If you don’t see the Education Cloud Settings tab, access it from App Launcher or see [Education Cloud Settings](https://help.salesforce.com/s/articleview?id=sfdo.eda_education_cloud_settings.htm).
2. In EDA Settings, click **Account Model** and then click **Edit**.
3. For Automatically Rename Lead-Converted Accounts, update the list of selected account record types to include the record types you want available for Account renaming when converting Leads.
4. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)

Note Make sure the RenameLeadConvertedAccounts\_TDTM Trigger Handler is enabled, otherwise Account renaming for converted Leads doesn’t work. For Trigger Handler details, see [Apex Class Descriptions for EDA](https://help.salesforce.com/s/articleview?id=sfdo.eda_apex_class_descriptions.htm).

If you have existing automation in place for Account naming, be sure to clear the Selected Account Record Types list in Automatically Rename Lead-Converted Accounts, including the Administrative and Household Accounts that are included by default.

For information about Account record types, refer to [Customize Administrative and Household Names](https://help.salesforce.com/s/articleview?id=sfdo.eda_custom_admin_and_hh_account_names.htm).
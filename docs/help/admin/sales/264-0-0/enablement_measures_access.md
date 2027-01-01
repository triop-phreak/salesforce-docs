---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ac0d9b0c1a4909fa608a079c9b883e1d3e85d5db640c2cd5a9dbc1fc2df1794
title: Resolving Access to Enablement Measures Objects and Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_measures_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_measures_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a9345360cf2a856c9e432b656adebc4ddf7e6697b13bcd58e9c50a5c042fd42
description: Sometimes Enablement admins can’t access objects, fields, or fields values when creating or editing measures. This scenario can happen when profiles, permission sets, or sharing settings restrict access or when the objects or fields are deleted or renamed.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Resolving Access to Enablement Measures Objects and Fields

Sometimes Enablement admins can’t access objects, fields, or fields values when creating or editing measures. This scenario can happen when profiles, permission sets, or sharing settings restrict access or when the objects or fields are deleted or renamed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

## Multiple Enablement Admins with Different Object- and Field-Level Security

Enablement Settings, under the section Let Enablement Admins Build Measures on All Objects and Fields, includes the option **Allow build access for all objects and fields**.

When this setting is off, Enablement admins can build measures using only the objects, fields, or field values that they have permission to access.

When this setting is on, Enablement admins can see the names of all objects, fields, and field values, but only when creating measures. Outside of Enablement, or when previewing a measure, access to all objects and fields remains restricted by object- and field-level security, including the ability to view associated data within records.

Turn on this setting in either of these situations.

- Multiple Enablement admins collaborate on programs but have different object- and field-level security.
- Your Enablement users have wider object- and field-level security than your Enablement admins have.

For example, maybe another Enablement admin has wider object- and field-level security than you, and they created a measure using objects and fields that you can’t access. When this setting is off, opening the measure shows a message for each hidden object or field explaining that it can’t be shown. If you try to edit or clone the measure, you must replace hidden objects or fields with available objects or fields. But, you can’t add a hidden object or field back after removing it and saving the measure. In this example, turning on **Allow build access for all objects and fields** can avoid the data access issue.

## Deleted or Renamed Objects and Fields

Sometimes you can’t see an object or field when you open a measure because the object or field was deleted or renamed. In this case, the measure becomes invalid, and it no longer tracks users’ progress until you update the measure to evaluate valid data.

## Sharing Settings

Sometimes you can’t see qualifying records during a measure preview, so it appears that the measure isn’t working correctly, even though the qualifying records exist. In this case, ask your Salesforce admin to check whether your company’s sharing settings are limiting your access.

- Make sure that your organizational-wide defaults are set to Public Read Only or Public Read/Write.
- If you’re controlling access using hierarchies, grant Enablement admins access to records at a level above Enablement users.

## Valid Measures That Are Hidden

When you’re editing a measure and you see a message that some objects or fields can’t be shown, check the status of the Valid field on the Enablement Measures page. From the App Launcher, find and select **Enablement Measures**.

If the measure is invalid, it’s no longer tracking users’ progress and you must correct the issue. See [Considerations for Creating and Editing Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_considerations.htm&release=264.0.0&type=5 "Work with your business operations expert and other Enablement team members to carefully identify the objects and fields you want to use for tracking job-related activity. Before you start creating or editing measures, review how you can safely modify prebuilt measures or measures that are already used in published programs. See how you can preview measures, handle invalid measures, and create more elaborate measures using related and custom objects.").

If the measure is valid, you aren’t required to adjust it. A valid measure is still measuring program progress, but your company’s security settings are likely preventing you from viewing the hidden objects or fields. To edit or clone a measure that includes hidden items, you must replace the hidden items with available ones. Before removing an object or field that's hidden to you, contact your Enablement team to make sure the hidden item isn't still in use. You can’t add a hidden object or field back after removing it and saving the measure.

#### See Also

- [Considerations for Setting Up Enablement](https://help.salesforce.com/s/articleView?id=sales.enablement_setup_considerations.htm&release=264.0.0&type=5 "If you’re a Salesforce admin, review considerations about Enablement before setting up the product for your users.")
- [Considerations for Creating and Editing Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_considerations.htm&release=264.0.0&type=5 "Work with your business operations expert and other Enablement team members to carefully identify the objects and fields you want to use for tracking job-related activity. Before you start creating or editing measures, review how you can safely modify prebuilt measures or measures that are already used in published programs. See how you can preview measures, handle invalid measures, and create more elaborate measures using related and custom objects.")
- [Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model&language=en_US)
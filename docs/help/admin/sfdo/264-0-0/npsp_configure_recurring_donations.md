---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82452886455e6bcac82c050dc95a9c7ba3fe2495a07a5b69e9b2f84b6f717241
title: Configure Recurring Donations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_configure_recurring_donations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_recurring_donations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9de613c0f92ba44bdbe8bd0beb45d559d625abbe50ead803fa39428b346e7ab6
description: Learn how to set security permissions, deploy components, and configure settings to use Recurring Donations in your org.
products:
  - Nonprofit
release: "264"
---
# Configure Recurring Donations

Learn how to set security permissions, deploy components, and configure settings to use Recurring Donations in your org.

- **[About Recurring Donations](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_recurring_donations.htm&release=264.0.0&type=5)**  
    Recurring Donations allows you to track gifts that donors have pledged over a period of time, including monthly, quarterly, yearly, and custom installment schedules.
- **[Assign Apex Classes](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_recurring_donations.htm&release=264.0.0&type=5)**  
    Give users access to Apex classes so they can work with Recurring Donations.
- **[Review Recurring Donation Settings](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_recurring_donations.htm&release=264.0.0&type=5)**  
    Before you begin using Recurring Donations, you should review, confirm, and optionally edit your Recurring Donations settings. NPSP provides default values, but you can change them at any time.
- **[Adjust Object Permissions for Recurring Donations](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_recurring_donations.htm&release=264.0.0&type=5)**  
    Provide object permissions so users can view, create, and edit recurring donations.
- **[Deploy Recurring Donation Lightning Components](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_recurring_donations.htm&release=264.0.0&type=5)**  
    Recurring Donations include Lightning record page components that provide details about upcoming installment Opportunities and schedule information. Deploy these components to get the most out of tracking recurring donations in NPSP.
- **[Assign Enhanced Recurring Donations Page Layout](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_recurring_donations.htm&release=264.0.0&type=5)**  
    Assign the **Enhanced Recurring Donations** page layout to all user profiles that need access to Recurring Donations.

## About Recurring Donations

Recurring Donations allows you to track gifts that donors have pledged over a period of time, including monthly, quarterly, yearly, and custom installment schedules.

This feature accommodates both Open-Ended (no end date set) and Fixed-Length (end date set) Recurring Donations.

Recurring Donations primarily uses these objects:

- Recurring Donation (custom object): Used to set the donor, schedule, and amount for the Recurring Donation.
- Opportunity (standard object): Used to track each individual installment for the Recurring Donation.

For continuous installment generation, recurring donation owners must be active users. These owners also own related opportunities. NPSP stops generating new opportunity installments if the owner becomes inactive.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Record Types are not fully supported in NPSP Recurring Donations. You can have record types configured, but your users can't select the record types in the Recurring Donations entry form. Instead, NPSP will use the default record type for their profile.

## Assign Apex Classes

Give users access to Apex classes so they can work with Recurring Donations.

To ensure that you can access and configure Recurring Donations, verify that user profiles have access to these Apex classes:

- `npsp.RD2_ChangeLogController`
- `npsp.RD2_EnablementDelegate_CTRL`
- `npsp.RD2_EntryFormController`
- `npsp.RD2_PauseForm_CTRL`
- `npsp.RD2_StatusAutomationSettings_CTRL`
- `npsp.RD2_StatusMappingSettings_CTRL`
- `npsp.RD2_VisualizeScheduleController`
- `npsp.UTIL_BatchJobProgress_CTRL`

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)

Important You must use the [Enhanced Profile User Interface](https://help.salesforce.com/articleview?id=users_profiles_about_enhanced_ui.htm) in order to access all available Apex classes.

If you don't have access to these Apex classes, you'll see an error when you click Recurring Donations in NPSP Settings and you won't have access to Recurring Donation page layout custom components.

To assign Apex classes:

1. Go to Setup.
2. In the Quick Find box, enter Profiles, then click **Profiles**.
3. Click the name of the profile you want to edit.
4. Click **Apex Class Access**.
5. Click **Edit**.
6. Add the appropriate apex classes to the Enabled Apex Class list.
7. Save your changes.

## Review Recurring Donation Settings

Before you begin using Recurring Donations, you should review, confirm, and optionally edit your Recurring Donations settings. NPSP provides default values, but you can change them at any time.

1. Click the **NPSP Settings** tab. If you don't see the tab, find it in the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/app_launcher_icon.png)).
2. Click **Recurring Donations** | **Recurring Donations**.
3. Click **Edit**.
4. Make changes as necessary, then click **Save**.

 
| Setting | Description |
| --- | --- |
| Recurring Donation Batch Size | The number of records to process at a time when running the Recurring Donations batch job. The default is 50. Reduce to a smaller number if the batch job is failing due to system limits. |
| Open Opportunity Behavior on RD Close | Tells NPSP what to do with any remaining open Opportunities when you change the Status of a Recurring Donation to Closed. The options are: Delete Open Opportunities, Mark Open Opportunities as Closed Lost, or No Action. |
| Add Campaign to All Opportunities | When selected, NPSP copies the Campaign you specified on the Recurring Donation to its installment Opportunities. |
| Installment Opportunity Auto-Creation | Specifies when NPSP will create installment Opportunities for Recurring Donations. The default is Always Create Next Installment. |
| Enable Recurring Donation Change Log | When enabled, NPSP creates a Recurring Donation Change Log record each time amount, schedule, or campaign fields of a Recurring Donation are updated. |
| Opportunity Record Type | The Opportunity record type assigned to the Recurring Donation's installment Opportunities. |
| Next Donation Date Match Range | The number of days before or after the Next Donation Date that NPSP won't create a new installment Opportunity if the next open Opportunity's Close Date is changed. Applies only to Recurring Donations where Installment Period is Monthly or Yearly. We do not recommend setting a value higher than 20 days. Default is 3. |
| Use Fiscal Year for Recurring Donations | When checked, this option enables fiscal year for Recurring Donation value totals. To set the fiscal year start month, go to Setup | Company Settings | Fiscal Year. NOTE: Use Standard Fiscal Year only. Do not enable Custom Fiscal Year. |
| Recurring Donation Name Format | When you create a Recurring Donation, NPSP automatically populates the Name using the specified name format. Choose Disable Automatic Naming to turn this feature off. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note If you enable the Recurring Donation Change Log, consider [disabling field history tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_field_history_tracking.htm&type=5&language=en_US) for Recurring Donations. Seeing both could confuse your users. However, the change log and field history might track different fields.

## Adjust Object Permissions for Recurring Donations

Provide object permissions so users can view, create, and edit recurring donations.

Enable Read, Create, and Edit [object-level security settings](https://help.salesforce.com/articleview?id=platform.perm_sets_object_perms_edit.htm&type=5) on your user profiles for these objects:

- Recurring Donations
- Opportunities

Optionally, enable Read access on your user profiles to the Recurring Donation Change Logs object if you wish to use that feature.

## Deploy Recurring Donation Lightning Components

Recurring Donations include Lightning record page components that provide details about upcoming installment Opportunities and schedule information. Deploy these components to get the most out of tracking recurring donations in NPSP.

Deploy these components on your Recurring Donation Lightning record pages:

- Recurring Donation Active Schedules
- Recurring Donation Installments
- Recurring Donation Change Log

To deploy the Recurring Donation Lightning components:

1. In Setup, click **Object Manager**.
2. Click **Recurring Donation**.
3. Click **Lightning Record Pages**.
4. Click the label of your org default Lighting record page.
5. Click **Edit**.
6. Click and drag each Lightning component onto the Lightning record page. We recommend placing the components in a column next to the page details.
7. Save your changes.

## Assign Enhanced Recurring Donations Page Layout

Assign the **Enhanced Recurring Donations** page layout to all user profiles that need access to Recurring Donations.

Learn how in [Assign Record Types and Page Layouts in the Enhanced Profile User Interface](https://help.salesforce.com/articleview?id=platform.users_profiles_record_types.htm&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note If you enable the Recurring Donation Change Log, add the Recurring Donation Change Log related list to the Enhanced Recurring Donations page layout.
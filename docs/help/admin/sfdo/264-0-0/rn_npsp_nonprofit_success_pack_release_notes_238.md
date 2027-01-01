---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9e91a873f93345eafc4e8ff4ed4cef790cfbf3c280ee214796b414e28c90841
title: Nonprofit Success Pack Summer '22 Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/rn_npsp_nonprofit_success_pack_release_notes_238.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb76135ec9e55e70bfbd3d93d056391d4848142f75fda6591c40b609c421e64c
description: Learn what's in NPSP (version 3.220) in Summer '22.
products:
  - Education
release: "264"
---
# Nonprofit Success Pack Summer '22 Release Notes

Learn what's in NPSP (version 3.220) in Summer '22.

- **[Changes](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the enhancements in NPSP (version 3.220) in Summer '22.
- **[Issues Closed](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the issues that we fixed in NPSP (version 3.220) in Summer '22.
- **[Community Ideas Delivered](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    Check out the features delivered thanks to community input.
- **[New Metadata](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new metadata in NPSP (version 3.220) in Summer '22.

## Changes

Learn about the enhancements in NPSP (version 3.220) in Summer '22.

- **[Account and Contact Sustainer Fields](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    We added Sustainer fields for tracking the recurring donor status at the Account and Contact level. The Sustainer fields indicate if an Account or Contact is an active, lapsed, or former recurring donor. The value is based on the Status of the related Recurring Donations.
- **[Accessibility Improvements](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the accessibility improvements for in NPSP (version 3.220) in Summer '22.
- **[Deceased Household Contacts](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    We introduced a new feature to help you manage deceased Contacts. When the Deceased checkbox is selected on all Contacts within a Household, NPSP selects the All Members Deceased checkbox on the related Household Account.
- **[Experience Cloud Donation Components](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    We created two Experience Cloud components that you can add to your donor site to display your donor’s hard credit giving history. The Giving Summary component shows the total amounts for lifetime donations, donations made this year, and donations made the prior year. The Donation History component provides donation details including individual amounts and dates. These components don't support Multiple Currencies.
- **[Guidance Center](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    If you are a new Salesforce customer, look for Guidance Center to help you to understand how to get started with setting up your org, and to be sure that you have a successful Salesforce implementation. Guidance Center is an in-app hub for admins to access resources for common tasks. We have built new NPSP specific guidance so that admins of NPSP orgs can get information on preparation, implementation best practices, and customization options.
- **[Import or Enter Tribute Gifts](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    We added tribute gift fields to Gift Entry and NPSP Data Importer. The new fields on the NPSP Data Import object map to the Tribute fields on the Opportunity. These fields also work with tributes on Elevate Giving Pages.
- **[NPSP Data Importer Enhancements](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the improvements for NPSP Data Importer in NPSP (version 3.220) in Summer '22.
- **[Recurring Donation Status Automation](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    We added Recurring Donation Status automation settings in NPSP Settings so the Recurring Donation Status updates when a donor misses installment payments.
- **[Relationships Viewer Tabular Mode](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    We introduced a tabular view to Relationships Viewer in order to provide a version that is accessible to those who use screen readers. Tabular view is included in the current Relationships Viewer page, but you must enable it.
- **[Fixes and Minor Enhancements](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    Review the fixes and minor enhancements in NPSP (version 3.220) in Summer '22.

### Account and Contact Sustainer Fields

We added Sustainer fields for tracking the recurring donor status at the Account and Contact level. The Sustainer fields indicate if an Account or Contact is an active, lapsed, or former recurring donor. The value is based on the Status of the related Recurring Donations.

To enable the new fields:

1. In Setup, click **Object Manager**.
2. Click **Account**.
3. Click **Fields & Relationships**.
4. Find and click Sustainer.
5. Click **Set Field-Level Security**.
6. Select **Read-Only** for each profile where you want to allow read access.
7. Save the profile settings.
8. Click **Page Layouts**.
9. Select a page layout to edit.
10. Click-and-drag **Sustainer** onto the page layout.
11. Save the page layout.
12. Repeat these steps for the Contact object.

### Accessibility Improvements

Learn about the accessibility improvements for in NPSP (version 3.220) in Summer '22.

- We added a label for "(opens in a new window)" to several Get Started with NPSP page components.
- We made accessibility improvements for assistive tech users in Get Started with NPSP.
- We made accessibility improvements for assistive tech users to Gift Entry.
- To assist screen readers, we added image information to the Trailhead logo on the end user Get Started page.
- We added aria text labels to checkboxes used on Get Started with NPSP pages.
- We improved accessibility for GAU Allocations management in Gift Entry.
- We updated the NPSP Contact Merge page to make a screen reader announcement when a user selects an empty field.
- We improved the error messages on the edit Level page so they are more descriptive to screen readers.
- We made all Contact Merge information accessible and accurate for keyboard-only users.
- We made accessibility and error message improvements to the Engagement Plan template editor.

### Deceased Household Contacts

We introduced a new feature to help you manage deceased Contacts. When the Deceased checkbox is selected on all Contacts within a Household, NPSP selects the All Members Deceased checkbox on the related Household Account.

To make the All Household Members Deceased field visible for users:

1. In Setup, click **Object Manager**.
2. Click **Account**.
3. Click **Fields & Relationships**.
4. Find and click **All Household Members Deceased**.
5. Click **Set Field-Level Security**.
6. Select **Read-Only** for each profile where you want to allow read access.
7. Save the profile settings.
8. Click **Page Layouts**.
9. Click **Household Layout**.
10. Click-and-drag **All Household Members Deceased** onto the page layout.
11. Save the page layout.

### Experience Cloud Donation Components

We created two Experience Cloud components that you can add to your donor site to display your donor’s hard credit giving history. The Giving Summary component shows the total amounts for lifetime donations, donations made this year, and donations made the prior year. The Donation History component provides donation details including individual amounts and dates. These components don't support Multiple Currencies.

### Guidance Center

If you are a new Salesforce customer, look for Guidance Center to help you to understand how to get started with setting up your org, and to be sure that you have a successful Salesforce implementation. Guidance Center is an in-app hub for admins to access resources for common tasks. We have built new NPSP specific guidance so that admins of NPSP orgs can get information on preparation, implementation best practices, and customization options.

Learn more about [Guidance Center](https://trailhead.salesforce.com/en/content/learn/modules/guidance-center-quick-look).

### Import or Enter Tribute Gifts

We added tribute gift fields to Gift Entry and NPSP Data Importer. The new fields on the NPSP Data Import object map to the Tribute fields on the Opportunity. These fields also work with tributes on Elevate Giving Pages.

Update your users' permissions for the new fields and add these to your page layouts:

- NPSP Data Import object:
    - Donation\_Honoree\_Information\_\_c
    - Donation\_Honoree\_Name\_\_c
    - Donation\_Notification\_Message\_\_c
    - Donation\_Notification\_Preference\_\_c
    - Donation\_Notification\_Recipient\_Email\_\_c
    - Donation\_Notification\_Recipient\_Info\_\_c
    - Donation\_Notification\_Recipient\_Name\_\_c
    - Donation\_Tribute\_Type\_\_c
- Opportunity object:
    - Honoree\_Information\_\_c
    - Notification\_Recipient\_Email\_\_c
    - Tribute\_Notification\_Date\_\_c
    - Tribute\_Notification\_Status\_\_c

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-sfdo_release_notes_238_246-264-0-0-production-enus/091a5a7b-c926-4b19-9c99-9d95a1df8562/images/icon_note.png)

Note If you have existing NPSP Data Import fields and mappings for the Opportunity tribute fields, we recommend deleting your old fields and mappings and use the packaged ones instead.

### NPSP Data Importer Enhancements

Learn about the improvements for NPSP Data Importer in NPSP (version 3.220) in Summer '22.

- In NPSP Data Importer we added the ability to process selected records in a list view. To use this new functionality, add the Import Selected Data Import Records button to your NPSP Data Import list views.
- We improved how NPSP Data Importer handles Opportunity Stages. When you've not set an Opportunity Stage on the NPSP Data Import record, NPSP Data Importer uses the value in NPSP Settings for Opportunity Stage When Fully Paid.

### Recurring Donation Status Automation

We added Recurring Donation Status automation settings in NPSP Settings so the Recurring Donation Status updates when a donor misses installment payments.

To access the new settings, grant access to the npsp.RD2\_StatusAutomationSettings\_CTRL Apex class to your user profile. For more info see [Assign Apex Classes](https://help.salesforce.com/s/articleview?id=sfdo.npsp_configure_recurring_donations.htm).

Learn more about these settings in [Automate Recurring Donation Status Changes](https://help.salesforce.com/s/articleview?id=sfdo.npsp_automate_rd_status.htm).

### Relationships Viewer Tabular Mode

We introduced a tabular view to Relationships Viewer in order to provide a version that is accessible to those who use screen readers. Tabular view is included in the current Relationships Viewer page, but you must enable it.

See [Manage Relationship Settings](https://help.salesforce.com/s/articleview?id=sfdo.npsp_manage_relationships_settings.htm) for more information.

### Fixes and Minor Enhancements

Review the fixes and minor enhancements in NPSP (version 3.220) in Summer '22.

- We removed the API connection in the legacy NPSP Getting Started page. Users who have this tab exposed will now see static links to our YouTube playlist and GitHub releases.
- We fixed an issue where the Latest Start Date on an NPSP Address record was being reset to the current date whenever the record got updated.
- We removed references and links to the Power of Us Hub and replaced them with links to the Trailblazer community.
- To handle aborted/failed Gift Entry batches, we added a field `Latest Apex Job Id` to help track the status of batches. This new field is a system field and doesn't need to be visible to users.
- We fixed an issue where some users were receiving a "Required fields are missing:Household\_Account\_\_c" or similar error when creating Contacts.
- We fixed a scenario where inserting or updating a Contact with a Primary Address Type, but no Address fields, would unnecessarily create, then delete, an Address record.
- We fixed an issue in Relationship Viewer where data couldn't be sorted by Name in an org with platform encryption enabled.
- We addressed a potential security vulnerability in our delete Contact behavior.
- We tightened security around access to NPSP Settings.
- We fixed an issue where if a Recurring Donation was created using the NPSP Data Importer, and with a Campaign defined, but no initial Opportunity defined, NPSP still created an initial Opportunity.
- When a user creates a Recurring Donation using the "New" button, NPSP redirects the user to the newly created record.
- We fixed an issue with the Relationship Viewer page where users would receive a 404 error when clicking the "Re-center on this Contact" link .
- We've fixed a bug where an Open Recurring Donation could be considered Completed if the Number of Planned and Number of Paid Installments were both set to zero. This situation only occurred when modifying a Recurring Donation outside of the standard user interface such as through the Data Loader or Developer Console.
- We tightened up cross-site scripting security vulnerabilities in NPSP Settings pages.
- Deleted field mappings are now excluded when the default Gift Entry template is generated.
- In the Recurring Donations tab, we added a list view showing all Recurring Donations. The display columns are Amount, Installment Period, and Next Payment Date.
- We fixed a bug when creating new Recurring Donations where the Installment Number does not show when Recurring Type is "Fixed" by default.
- We fixed an issue where certain Elevate-connected Recurring Donations could not be updated from NPSP.

## Issues Closed

Learn about the issues that we fixed in NPSP (version 3.220) in Summer '22.

- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000002dl9wqaa&title=gift-entry-batches-with-batch-failures-or-aborted-batches-remain-in-a-perpetually-processing-state): Gift Entry Batches with Batch Failures or Aborted Batches Remain in a Perpetually Processing State
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000002dl9vqaa&title=default-primary-address-type-with-blank-address-fields-cause-blank-address-record-to-be-inserted-and-deleted): Default Primary Address Type with Blank Address Fields Cause Blank Address Record to be Inserted and Deleted
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000000phnuqaq&title=404-error-in-relationships-viewer-when-clicking-re-center-on-this-contact-link): 404 Error in Relationships Viewer When Clicking Re-Center on this Contact Link
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000002dlcpqai&title=enhanced-recurring-donations-a-non-null-value-in-number-planned-installments-for-an-open-ended-rd-causes-next-donation-date-to-be-null): Enhanced Recurring Donations—A non-null value in "Number Planned Installments" for an Open Ended RD causes Next Donation Date to be null
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000002dlc6qai&title=enhanced-recurring-donations-users-cannot-enter-number-of-planned-installments-when-defaulting-the-recurring-type-field-to-fixed): Enhanced Recurring Donations—Users cannot enter Number of Planned Installments when defaulting the Recurring Type field to Fixed
- [Known Issue:](https://github.com/salesforcefoundation/npsp/issues/6695) BDI/NPSP Data Import—Duplicate Opportunities when importing Recurring Donations with Campaigns via BDI
- [Known Issue:](https://trailblazer.salesforce.com/issues_view?id=a1p4v000000qangqau&title=npsp-summer-22-customers-with-state-country-picklists-are-missing-state-and-country-values-on-new-account-and-address-records) Customers with State/Country Picklists Are Missing State and Country values on new Account and Address records
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v0000029kddqaq): Users receive an "Unknown Error" when trying to create or edit a Recurring Donation

## Community Ideas Delivered

Check out the features delivered thanks to community input.

- [Idea delivered:](https://ideas.salesforce.com/s/idea/a0b8w00000ge7a7uaj/elevate-ability-to-control-stage-for-closedwon-opportunity) Elevate - Ability to control stage for Closed/Won Opportunity
- [Idea delivered:](https://ideas.salesforce.com/s/idea/a0b8w00000gdkqyuab/indication-on-account-when-all-household-members-are-deceased) Indication on Account when all Household members are deceased

## New Metadata

Learn about the new metadata in NPSP (version 3.220) in Summer '22.

- **[Apex Classes](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new Apex classes in NPSP (version 3.220) in Summer '22.
- **[Actions and Buttons](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the actions and buttons in NPSP (version 3.220) in Summer '22.
- **[Fields](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new fields in NPSP (version 3.220) in Summer '22.
- **[Visualforce Pages](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new Visualforce page in NPSP (version 3.220) in Summer '22.
- **[Lightning Web Components](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new Lightning web components in NPSP (version 3.220) in Summer '22.
- **[Custom Setting Fields](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new custom setting fields in NPSP (version 3.220) in Summer '22.
- **[Field Mappings (custom metadata type records)](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new field mappings in NPSP (version 3.220) in Summer '22.
- **[Aura Components](https://help.salesforce.com/s/articleView?id=sfdo.rn_npsp_nonprofit_success_pack_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new Aura components in NPSP (version 3.220) in Summer '22.

### Apex Classes

Learn about the new Apex classes in NPSP (version 3.220) in Summer '22.

- SfdoInstrumentationService
- SfdoInstrumentationService\_TEST
- SfdoInstrumentationEnum
- SfdoInstrumentationMock
- RD2\_StatusAutomationSettings\_CTRL
- RD2\_StatusAutomationSettings\_TEST
- RD2\_StatusAutomationView
- RD2\_StatusAutomationService
- RD2\_StatusAutomationService\_TEST
- RelationshipSelector
- RelationshipsService
- RelationshipsTreeGridController
- RelationshipsTreeGrid\_TEST
- GivingSummaryController
- GivingSummaryController\_TEST

### Actions and Buttons

Learn about the actions and buttons in NPSP (version 3.220) in Summer '22.

- Import Selected Data Import Records

### Fields

Learn about the new fields in NPSP (version 3.220) in Summer '22.

- Account.Sustainer\_\_c
- Account.All\_Members\_Deceased\_\_c
- Contact.Sustainer\_\_c
- DataImport\_\_c.Donation\_Honoree\_Information\_\_c
- DataImport\_\_c.Donation\_Honoree\_Name\_\_c
- DataImport\_\_c.Donation\_Notification\_Message\_\_c
- DataImport\_\_c.Donation\_Notification\_Preference\_\_c
- DataImport\_\_c.Donation\_Notification\_Recipient\_Email\_\_c
- DataImport\_\_c.Donation\_Notification\_Recipient\_Info\_\_c
- DataImport\_\_c.Donation\_Notification\_Recipient\_Name\_\_c
- DataImport\_\_c.Donation\_Tribute\_Type\_\_c
- DataImport\_\_c.Recurring\_Donation\_ACH\_Last\_4\_\_c
- DataImport\_\_c.Recurring\_Donation\_Card\_Expiration\_Month\_\_c
- DataImport\_\_c.Recurring\_Donation\_Card\_Expiration\_Year\_\_c
- DataImport\_\_c.Recurring\_Donation\_Card\_Last\_4\_\_c
- DataImport\_\_c.Recurring\_Donation\_Elevate\_Event\_Version\_\_c
- DataImportBatch\_\_c.Latest\_Apex\_Job\_Id\_\_c
- Opportunity.Honoree\_Information\_\_c
- Opportunity.Notification\_Recipient\_Email\_\_c
- Opportunity.Tribute\_Notification\_Date\_\_c
- Opportunity.Tribute\_Notification\_Status\_\_c

### Visualforce Pages

Learn about the new Visualforce page in NPSP (version 3.220) in Summer '22.

- STG\_PanelRDStatusAutomationSettings.page

### Lightning Web Components

Learn about the new Lightning web components in NPSP (version 3.220) in Summer '22.

- rd2StatusAutomationSettings
- relationshipsNavigator
- relationshipsTreeGrid
- givingSummary
- givingSummaryDetailPage

### Custom Setting Fields

Learn about the new custom setting fields in NPSP (version 3.220) in Summer '22.

- npe03\_\_Recurring\_Donations\_Settings\_\_c.StatusAutomationClosedValue\_\_c
- npe03\_\_Recurring\_Donations\_Settings\_\_c.StatusAutomationLapsedValue\_\_c
- npe03\_\_Recurring\_Donations\_Settings\_\_c.StatusAutomationDaysForClosed\_\_c
- npe03\_\_Recurring\_Donations\_Settings\_\_c.StatusAutomationDaysForLapsed\_\_c

### Field Mappings (custom metadata type records)

Learn about the new field mappings in NPSP (version 3.220) in Summer '22.

- Recurring\_Donation\_ACH\_Last\_4
- Recurring\_Donation\_Card\_Expiration\_Month
- Recurring\_Donation\_Card\_Expiration\_Year
- Recurring\_Donation\_Card\_Last\_4
- Recurring\_Donation\_Elevate\_Event\_Version

### Aura Components

Learn about the new Aura components in NPSP (version 3.220) in Summer '22.

- REL\_RelationshipsApp
- REL\_RelationshipsContainer
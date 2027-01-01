---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7468cb032ee44722387d0139cb3050e4add5cfd4392210e9a3ad0726dcb4b6a3
title: Nonprofit Success Pack Winter '23 Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/nonprofit_success_pack_release_notes_240.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.nonprofit_success_pack_release_notes_240.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12e0035fb313a4abc8550860dae776cbea1c75d1edfc0cac1a16eeb0a7d13152
description: Learn what's in Nonprofit Success Pack (version 3.223) in Winter '23.
products:
  - Education
release: "264"
---
# Nonprofit Success Pack Winter '23 Release Notes

Learn what's in Nonprofit Success Pack (version 3.223) in Winter '23.

- **[Critical Changes](https://help.salesforce.com/s/articleView?id=sfdo.nonprofit_success_pack_release_notes_240.htm&release=264.0.0&type=5)**  
    We've improved security of NPSP Settings by restricting access to Admins only.
- **[Changes](https://help.salesforce.com/s/articleView?id=sfdo.nonprofit_success_pack_release_notes_240.htm&release=264.0.0&type=5)**  
    Learn about the enhancements in Nonprofit Success Pack (version 3.223) in Winter '23.
- **[Features Intended for Future Release](https://help.salesforce.com/s/articleView?id=sfdo.nonprofit_success_pack_release_notes_240.htm&release=264.0.0&type=5)**  
    We added a couple of fields to the Payments object to support a future partial refund feature.
- **[Issues Closed](https://help.salesforce.com/s/articleView?id=sfdo.nonprofit_success_pack_release_notes_240.htm&release=264.0.0&type=5)**  
    Learn about the issues that we fixed in Nonprofit Success Pack (version 3.223) in Winter '23.
- **[New Metadata](https://help.salesforce.com/s/articleView?id=sfdo.nonprofit_success_pack_release_notes_240.htm&release=264.0.0&type=5)**  
    Learn about the new metadata in Nonprofit Success Pack (version 3.223) in Winter '23.

## Critical Changes

We've improved security of NPSP Settings by restricting access to Admins only.

## Changes

Learn about the enhancements in Nonprofit Success Pack (version 3.223) in Winter '23.

### Recurring Donations Enhancements

Learn about the improvements for recurring donations in Nonprofit Success Pack (version 3.223) in Winter '23.

- We added non-Elevate Recurring Donations to Gift Entry. Let your users enter batches of Recurring Donations by granting them Read and Edit access to the **Allow Recurring Donations** field on the NPSP Data Import Batches object.
- We added the ability for donors to manage their Recurring Donations in the Experience Cloud Donor Portal. Learn more in [Add Experience Cloud Components to your Donor Portal](https://help.salesforce.com/s/articleview?id=sfdo.npsp_add_experience_cloud_components_to_your_site.htm&type=5).
- We added new settings that filter Recurring Donation Batch jobs, based on the number of days since the child Opportunities were modified. Learn more in [Override the N-Day Value](https://help.salesforce.com/s/articleview?id=sfdo.npsp_custom_rllps_jobs.htm&type=5&language=en_us#topic-2208) section of the _Batch Job Modes for Customizable Rollups_ article.

### Additional NPSP Enhancements

Review additional enhancements in Nonprofit Success Pack (version 3.223) in Winter '23.

- Users can now process full refunds in NPSP. For set up instructions, go to Set Up Refunds in the [Configure Opportunity Payments](https://help.salesforce.com/s/articleview?id=sfdo.npsp_configure_opportunity_payments.htm&type=5) article.
- We added a new Contact Duplicate Rules matching option for Batch Data Import that runs all active duplicate rules for the Contacts object that are managed in **Setup** | **Duplicate Management**.

### Other NPSP Improvements

Review other enhancements in Nonprofit Success Pack (version 3.223) in Winter '23.

- NPSP now supports Brazilian Portuguese.
- We improved security around Contact Merge.
- We improved security around Customizable Rollups.
- We fixed an issue where encrypted fields blocked push upgrades to the NPSP Summer '22 release (NPSP 3.217).
- We now support Multiple Currencies in the Donation History and Giving Summary components for the Experience Cloud Donor Portal.

## Features Intended for Future Release

We added a couple of fields to the Payments object to support a future partial refund feature.

## Issues Closed

Learn about the issues that we fixed in Nonprofit Success Pack (version 3.223) in Winter '23.

### Gift Entry Issues Closed

Learn about the issues that we fixed in Nonprofit Success Pack (version 3.223) in Winter '23 for gift entry.

- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000002dleoqay): Error if Account1 is Donor Type to update open Household Opportunity.
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v0000029konqai): Field permission error persists after correcting the field level permission.
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000002ibswqaq): Unable to Access Gift Entry Form or Create/Edit/Clone Templates when Lightning Web Security is Enabled.
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v0000029kriqai): Unable to load Batch for Users with certain Locales.
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000002iuerqam): Attempting to Change GAU Allocation on Existing Gift with Default GAU, Fails Batch, but Updates Gift.
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000002dldeqay): Editing Default GAU Allocations on Existing Gifts Causes Error in Gift Entry.

### Other Issues Closed

Learn about other issues that we fixed in Nonprofit Success Pack (version 3.223) in Winter '23.

- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000001cqhrqam): NPSP Data Importer—Utilizing "Import Selected Data Import Records" button to Import Data Import Records results in SOQL Error and Failure.
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v0000029kwnqai): Recurring Donations—The Recurring Donation Pause API cannot be called from a custom Apex class.
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v00000214jpqaa): Experience Cloud Donor Portal—Giving Summary Component displays totals as $ amounts for non-$-based customers.
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000001nuivqaa): SFDO Accounting Subledger—$0 Opportunity with $0 Allocations causes Divide by Zero Error.
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v0000029kcyqaa): The "Notification Receipient Email" field (npsp\_\_Notification\_Recipient\_Email\_\_c) on Opportunity is misspelled as "Notification Receipient Email"

## New Metadata

Learn about the new metadata in Nonprofit Success Pack (version 3.223) in Winter '23.

### Fields

Learn about the new fields in Nonprofit Success Pack (version 3.223) in Winter '23.

- npe01\_\_OppPayment\_\_c.npsp\_\_OriginalPayment\_\_c
- npe01\_\_OppPayment\_\_c.npsp\_\_DebitType\_\_c
- npe03\_\_Recurring\_Donations\_Settings\_\_c.npsp\_\_ExcludeClosedRecurringDonations\_\_c
- npsp\_\_DataImportBatch\_\_c.npsp\_\_Allow\_Recurring\_Donations\_\_c
- npsp\_\_Customizable\_Rollup\_Settings\_\_c.npsp\_\_LimitRecalculatedRecurringDonations\_\_c
- npsp\_\_Customizable\_Rollup\_Settings\_\_c.npsp\_\_RecurringDonationLastNDays\_\_c
- npsp\_\_Gift\_Entry\_Settings\_\_c.npsp\_\_Enable\_Recurring\_Donations\_in\_Gift\_Entry\_\_c

### Lightning Web Components

Learn about the new Lightning web components in Nonprofit Success Pack (version 3.223) in Winter '23.

- geRecurringGiftInfo
- geModalRecurringDonation
- rd2RecurringDonation
- refundPayment
- stopRecurringDonationModal
- utilInlineText

### Apex Classes

Learn about the new Apex classes in Nonprofit Success Pack (version 3.223) in Winter '23.

- BDI\_ContactService\_TEST
- BDI\_Donations\_TEST3
- GE\_SettingsService
- GiftBatchForQueueable\_TEST
- GiftBatchForQueueable
- GiftsSelectorForProcessing\_TEST
- GiftsSelectorForProcessing
- PMT\_ValidationService\_TEST
- PMT\_ValidationService
- PMT\_RefundService\_TEST
- PMT\_RefundService
- PMT\_RefundController\_TEST
- PMT\_RefundController
- PaymentSelector\_TEST
- PaymentSelector
- RD2\_ERecurringDonationsSelector\_TEST
- RD2\_ERecurringDonationsSelector
- RD2\_ETableController\_TEST
- RD2\_ETableController
- UTIL\_DuplicateMgmt\_TEST
- UTIL\_DuplicateMgmt

### Action

Learn about the new action in Nonprofit Success Pack (version 3.223) in Winter '23.

- Refund on Payments

### Visualforce Component

Learn about the new Visualforce component in Nonprofit Success Pack (version 3.223) in Winter '23.

- InsufficientPermissions
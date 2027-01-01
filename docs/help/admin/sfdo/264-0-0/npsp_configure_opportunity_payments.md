---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e85215d340a3604718b177e8556181403b4582319527d444ee1e91ab8e242c2
title: Configure Opportunity Payments in NPSP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_configure_opportunity_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_opportunity_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 345388b898b97889cbd122534ed4e14d67af279a7a1831d51c73d7957a046e01
description: Set up and manage Opportunities, Payments, and Refunds in Nonprofit Success Pack.
products:
  - Nonprofit
release: "264"
---
# Configure Opportunity Payments in NPSP

Set up and manage Opportunities, Payments, and Refunds in Nonprofit Success Pack.

- **[Opportunities Automatically Create Payment Records](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_opportunity_payments.htm&release=264.0.0&type=5)**  
    In Nonprofit Success Pack, when you save a new Opportunity, related Payment records are created. This is true even for single-payment donations (that is, donations paid in a "lump sum"). When you create a new Opportunity and set the Stage field to Posted, NPSP creates a Payment for the full donation amount and records the donation as "paid in full".
- **[Map Opportunity Fields to Payment Fields](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_opportunity_payments.htm&release=264.0.0&type=5)**  
    Use Payment Mappings to automatically copy values from Opportunity record fields to Payments, whenever you create a new Payment or update an open Opportunity. You may want to do this so that details from the Opportunity record also appear in the Payment record for easy reference or billing. Salesforce executes the mapping for automatically added Payments, as well as Payments created through the Payment scheduler. Manually created single Payments will not use the mappings defined here.
- **[Disable Payments](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_opportunity_payments.htm&release=264.0.0&type=5)**  
    Disable creating Payments for all Opportunities or limit creating Payments for specific Opportunity type or record type.
- **[Create Missing Payments](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_opportunity_payments.htm&release=264.0.0&type=5)**  
    If you disable and re-enable Payments, some of your Opportunities may be missing Payment records. You can run a batch process to create the Payment records.
- **[Set Opportunity Stage for When Fully Paid](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_opportunity_payments.htm&release=264.0.0&type=5)**  
    Tell Salesforce what Stage you want an Opportunity to be when all the payments are paid. NPSP Data Importer and related features like Gift Entry and Elevate connector also use this Stage when you don't otherwise specify an Opportunity's stage.
- **[Set Up Refunds](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_opportunity_payments.htm&release=264.0.0&type=5)**  
    Sometimes mistakes happen. Fix a donation entry error or help a donor in need with a refund. To be able to refund donations, first set up NPSP to issue refunds.

## Opportunities Automatically Create Payment Records

In Nonprofit Success Pack, when you save a new Opportunity, related Payment records are created. This is true even for single-payment donations (that is, donations paid in a "lump sum"). When you create a new Opportunity and set the Stage field to Posted, NPSP creates a Payment for the full donation amount and records the donation as "paid in full".

You can override this behavior on an individual Opportunity by selecting the Do Not Automatically Create Payment checkbox when you create the Opportunity. You can also exclude specific Opportunity record types from automatic Payments in NPSP Settings.

You can turn off automatic Payment behavior entirely, or for specific Opportunity record types or Opportunity types. For more information, see [Disable Payments](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_opportunity_payments.htm&release=264.0.0&type=5 "Set up and manage Opportunities, Payments, and Refunds in Nonprofit Success Pack.").

## Map Opportunity Fields to Payment Fields

Use Payment Mappings to automatically copy values from Opportunity record fields to Payments, whenever you create a new Payment or update an open Opportunity. You may want to do this so that details from the Opportunity record also appear in the Payment record for easy reference or billing. Salesforce executes the mapping for automatically added Payments, as well as Payments created through the Payment scheduler. Manually created single Payments will not use the mappings defined here.

Payment mapping **requires that you have two fields (one on Opportunity, one on Payment) of a matching type in order to create a mapping between them**. When you create a mapping, information from an Opportunity field displays in the mapped Payment field, but not vice versa. In other words, information from Opportunity fields can appear in Payments but not the other way around.

1. Click the **NPSP Settings** tab. If you don't see the tab, find it in the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/app_launcher_icon.png)).
2. Click **Donations** | **Payment Mappings**.
3. Click **New Payment Field Mapping**.
4. In the Opportunity Field list, select the Opportunity object field you want to map from. Once selected, all the fields of the matching data type on the Payments object are shown in the Payment Field list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note You can't map an Opportunity field that has the same name as the Payment object (payment\_\_c).
5. From the Payment Field list, select the Payment field you want to map to.
    
    In the example below, the administrator has created a new field in the Opportunity object called Payment Type. When you select Payment Type from the Opportunity Field list, you can choose any field on the Payment object that uses the same data type.
6. Click the **Create Custom Mapping** button to complete your mapping.

The next time a payment is created in this organization, the Payment Type from the Opportunity is saved in the Payment Method field in the Payment details.

## Disable Payments

Disable creating Payments for all Opportunities or limit creating Payments for specific Opportunity type or record type.

### Disable Payment Creation for All Opportunities

To disable automatic Payment creation for all Opportunities:

1. Click the **NPSP Settings** tab. If you don't see the tab, find it in the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/app_launcher_icon.png)).
2. Click **Donations** | **Payments**.
3. Click **Edit.**
4. Deselect **Automatic Payment Creation**.
5. Save your work.

### Disable Payments for Specific Opportunity Types and Record Types

You can exclude specific Opportunity record types from automatic Payment creation. You can also exclude specific Opportunity types (as specified by the Type picklist.)

1. Click the **NPSP Settings** tab. If you don't see the tab, find it in the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/app_launcher_icon.png)).
2. Click **Donations** | **Payments**.
3. Click **Edit.**
4. To disable automatic Payment creation for specific record types, select the record types in the **Exclude Opp Record Types** field. To disable automatic Payment creation for specific Opportunity types, select the types in the **Excluded Opp Types** field.
5. Save your work

![Excluded Opp Record Types and Excluded Opp Types](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/multi-pymt_dontns_exclopps.png)

## Create Missing Payments

If you disable and re-enable Payments, some of your Opportunities may be missing Payment records. You can run a batch process to create the Payment records.

For more information, see [Create Missing Payments](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manually_process_batch_jobs.htm&release=264.0.0&type=5 "NPSP includes scheduled batch jobs that are designed to calculate rollups and keep your data clean. Run any of these jobs manually if you need to perform these tasks before the next scheduled run of the batch job.").

## Set Opportunity Stage for When Fully Paid

Tell Salesforce what Stage you want an Opportunity to be when all the payments are paid. NPSP Data Importer and related features like Gift Entry and Elevate connector also use this Stage when you don't otherwise specify an Opportunity's stage.

1. Click the **NPSP Settings** tab. If you don't see the tab, find it in the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/app_launcher_icon.png)).
2. Click **Donations** | **Payments**.
3. Edit the setting, and set the value in **Opportunity Stage for When Fully Paid**.
4. Save your work.

## Set Up Refunds

Sometimes mistakes happen. Fix a donation entry error or help a donor in need with a refund. To be able to refund donations, first set up NPSP to issue refunds.

1. Grant your users Read and Edit access to these fields on the custom Payment object:
    
    - Debit Type
    - Original Payment
    - Payment Amount
2. Give your users access to the npsp.PMT\_RefundController Apex class.
    
    1. From Setup, in the Quick Find box, enter Profiles, then click **Profiles**.
    2. Click the name of the profile you want to edit.
    3. Click **Apex Class Access**.
    4. Click **Edit**.
    5. Add **npsp.PMT\_RefundController** to the Enabled Apex Classes list.
    6. Save your changes.
3. Add the refund option to your Payment pages.
    
    1. From the object management settings for the Payment Custom Object, go to Page Layouts.
    2. Click **Payment Layout**.
    3. Find Mobile & Lightning Actions in the palette and drag the **Refund** action to the Salesforce Mobile and Lightning Experience Actions panel.
    4. Save your layout.
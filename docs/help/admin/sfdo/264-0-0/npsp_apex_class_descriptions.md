---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77237a9f06c3ff129db035a1aaf39582b87b8658a935c676115495f2621a217f
title: Apex Class Descriptions for NPSP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_apex_class_descriptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_apex_class_descriptions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1329d91efb97aef4bb28060ac120c289a33122554aeba8e98dc5e70b76b19975
description: Below is a list of Apex classes managed by Table-Driven Trigger Management (TDTM) along with a description of each. Some classes appear multiple times because more than one Trigger Handler can reference the same class.
products:
  - Nonprofit
release: "264"
---
# Apex Class Descriptions for NPSP

Below is a list of Apex classes managed by Table-Driven Trigger Management (TDTM) along with a description of each. Some classes appear multiple times because more than one Trigger Handler can reference the same class.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)

Important Use these descriptions to help inform your decisions when using TDTM. In order to answer technical questions about how a class works, refer to our [GitHub code repository](https://github.com/salesforcefoundation/npsp).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Object</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Class Name</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Description</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Account</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/tdtm/triggerHandlers/account/ACCT_Accounts_TDTM.cls" target="_blank">ACCT_Accounts_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p> For inserted or updated Accounts, this class checks the Account Model selected in <span id="npsp_apex_class_descriptions__guid-d5efb476-9679-471f-9360-74d48973b76c"><a name="npsp_apex_class_descriptions__guid-d5efb476-9679-471f-9360-74d48973b76c"><!-- --></a>NPSP</span> Settings and sets these system fields: </p>
              <ul>
                <li> npe01__SYSTEM_AccountType__c </li>
                <li> npe01__SYSTEMISINDIVIDUAL__c </li>
              </ul>
              <p style="margin-bottom:0;">Based on <span id="npsp_apex_class_descriptions__guid-75c77df0-bab7-4335-9b6e-1e547ebca72d"><a name="npsp_apex_class_descriptions__guid-75c77df0-bab7-4335-9b6e-1e547ebca72d"><!-- --></a>NPSP</span> Household Naming Settings, the class also updates Household Names on any Household Accounts in the transaction (if necessary). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Account</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/SalesforceFoundation/NPSP/blob/main/force-app/main/default/classes/ACCT_AccountMerge_TDTM.cls" target="_blank">ACCT_AccountMerge_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This class supports data management during the Account Merge process. When Accounts are merged, the class: </p>
              <ul>
                <li>Updates the Account Name, and Formal and Informal Greeting fields</li>
                <li>Recalculates Household Soft Credits </li>
                <li>Recalculates Opportunity rollups</li>
                <li>Deletes duplicate Addresses and propagates the Default Address to the appropriate Account and Contacts</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Account</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/ACCT_CascadeDeleteLookups_TDTM.cls" target="_blank">ACCT_CascadeDeleteLookups_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">When you delete an Account, this class deletes Recurring Donations, Allocations, and Relationships that are related to the Account through various lookup fields.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Account</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/tdtm/triggerHandlers/account/ADDR_Account_TDTM.cls" target="_blank">ADDR_Account_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">When you update the values on Billing Address fields (Billing Street, Billing City, etc), this class creates related Address records for Accounts that have Address Management enabled (in <span id="npsp_apex_class_descriptions__guid-d3f71934-765e-41ea-9f33-c3c8e4e689bf"><a name="npsp_apex_class_descriptions__guid-d3f71934-765e-41ea-9f33-c3c8e4e689bf"><!-- --></a>NPSP</span> Settings). This class is suppressed when inserting new Household Contacts, as ACCT_IndividualAccounts_TDTM creates the Address.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Account</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/AFFL_Affiliations_TDTM.cls" target="_blank">AFFL_Affiliations_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">When you populate or update the Primary Contact field on an Organization Account, this class creates or updates Affiliation records. The class copies the Title from the related Primary Contact and sets the Affiliation Role field to the same value. The class also sets the Affiliation Status to Current.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Account_Soft_Credit__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/OPP_AccountSoftCredit_TDTM.cls" target="_blank">OPP_AccountSoftCredit_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">In orgs with Multiple Currencies enabled, this class syncs Account Soft Credit CurrencyIsoCode with its related Opportunity. This class also blocks manual CurrencyIsoCode changes made directly to the Account Soft Credit.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Address__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/tdtm/triggerHandlers/address/ADDR_Addresses_TDTM.cls" target="_blank">ADDR_Addresses_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">When you insert or update an Address record, this class updates related Account and Contact records. Specifically, this class updates the Account Billing Address fields with the current Seasonal Address or Default, clears the Default Address on non-default Addresses, and updates the Contact addresses with the current Seasonal or Default (if there is no override). This class is suppressed when inserting new Household Contacts, as ACCT_IndividualAccounts_TDTM sets the Current Address value on the new Contact.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Address__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/ADDR_Validator_TDTM.cls" target="_blank">ADDR_Validator_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">If automatic Address verification is enabled, this class sets each Address's Verification Status to Pending or Verification Required. This class then calls the verification service, sends the Address to the service, and updates the Address record using the returned values.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Affiliation__c </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/AFFL_Affiliations_TDTM.cls" target="_blank">AFFL_Affiliations_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This class handles changes to the Primary Affiliation field on related Contacts when you insert, update, delete, or undelete an Affiliation record. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Allocation__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/ALLO_Allocations_TDTM.cls" target="_blank">ALLO_Allocations_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>When you create or update a GAU Allocation record, this class prevents Allocations from exceeding the parent Amount, and calculates Amount for percentage-based Allocations. </p>
              <p style="margin-bottom:0;"> For Recurring Donation Allocations, the class updates any open Opportunity's Allocations. It also replaces any pre-existing Allocations from a related Campaign with the Recurring Donation Allocations.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Allocation__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/ALLO_PaymentSync_TDTM.cls" target="_blank">ALLO_PaymentSync_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">In orgs with Payment Allocations enabled, this class syncs changes between Opportunities and Payment Allocations.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">AutoNumber__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/AN_AutoNumber_TDTM.cls" target="_blank">AN_AutoNumber_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">In orgs with Batch Number enabled, this class adds the batch number to an <span id="npsp_apex_class_descriptions__npsp_cust_obj"><a name="npsp_apex_class_descriptions__npsp_cust_obj"><!-- --></a>NPSP Data Import</span> Batch record when the batch is created. See <a href="https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_batch_numbers.htm&amp;release=264.0.0&amp;type=5" title="For audit purposes, use auto-generated batch numbers to track Opportunity and Payment records created in batches.">Configure Batch Numbers for Donations</a> for information on enabling Batch Number. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Campaign</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/ALLO_Multicurrency_TDTM.cls" target="_blank">ALLO_Multicurrency_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>When you update the CurrencyIsoCode on a Campaign, this class updates the CurrencyIsoCode to the same value on all related child GAU Allocations. </p>
              <p style="margin-bottom:0;">This class only applies to orgs using Multiple Currencies. Advanced Currency Management is not supported.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Campaign</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/CAM_CascadeDeleteLookups_TDTM.cls" target="_blank">CAM_CascadeDeleteLookups_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">When you delete a Campaign, the class deletes all related GAU Allocation records.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">CampaignMember</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/REL_Relationships_Cm_TDTM.cls" target="_blank">REL_Relationships_Cm_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">When Relationships Autocreation is configured for the Campaign Member object, this class creates Relationship records per the configured values.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/tdtm/triggerHandlers/contact/ACCT_IndividualAccounts_TDTM.cls" target="_blank">ACCT_IndividualAccounts_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This class implements the appropriate Account Model: Household, One-to-One, or Individual Bucket. When you insert a Contact, this class is called and creates a related Household Account, One-to-One Account, or adds the Contact to the Individual bucket Account. If address information is provided on the Contact, this class creates a related Address record.</p>
              <p style="margin-bottom:0;">This class also updates Household Account Name, Primary Contact, and recalculation of rollups.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/tdtm/triggerHandlers/contact/ADDR_Contact_TDTM.cls" target="_blank">ADDR_Contact_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> This class implements Address Management on Contacts in Household Accounts. When you insert a Contact with address information or update a Contact's address information, this class creates a new default Address record (unless Address Override is set). </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/AFFL_Affiliations_TDTM.cls" target="_blank">AFFL_Affiliations_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>When you populate or update the Primary Affiliation field on a Contact, the class: </p>
              <ul>
                <li>Creates a new primary Affiliation record</li>
                <li>Copies the Title from the related Contact to the Role field on the Affiliation</li>
                <li>Sets the Primary field on the Affiliation to true </li>
                <li>Sets the Primary field to false for all existing primary Affiliations</li>
                <li>Sets the Status, Start Date, and End Date fields</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/CON_CascadeDeleteLookups_TDTM.cls" target="_blank">CON_CascadeDeleteLookups_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">When you delete a Contact, this class deletes all related Relationships.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/CON_ContactMerge_TDTM.cls" target="_blank">CON_ContactMerge_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p> This class supports data management during the Contact Merge process. When you merge Contacts, this class: </p>
              <ul>
                <li>Updates the Account Name, Formal, and Informal Greeting fields</li>
                <li>Reparents Opportunities to the Account of the merged Contact</li>
                <li>Recalculates Household Soft Credits </li>
                <li>Recalculates Opportunity rollups</li>
                <li>Deletes duplicate Affiliations</li>
                <li>Deletes duplicate Relationships</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/CON_DoNotContact_TDTM.cls" target="_blank">CON_DoNotContact_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p> This class updates fields on the Contact when you check the Deceased or Do Not Contact checkboxes. </p>
              <p> When you update Deceased to true on a Contact, this class sets Do Not Contact to true and removes the Contact from the Household Name. </p>
              <p style="margin-bottom:0;">When you update Do Not Contact to true, this class sets Do Not Call and Email Opt Out to true. </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/HH_Households_TDTM.cls" target="_blank">HH_Households_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>When you insert, update, or delete a Contact, this class: </p>
              <ul>
                <li>Creates a Household record for a newly inserted Contact (unless excluded by Record Type)</li>
                <li>Updates the Household name to reflect changes to related Contact records (respects naming exclusions)</li>
                <li>Deletes the Household if there are no Contacts related to it</li>
              </ul>
              <p style="margin-bottom:0;"> This class is only relevant if you're using the One-to-One or Individual Account model and are using the custom Household object (npo02_Household__c). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Contact</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/REL_Relationships_Con_TDTM.cls" target="_blank">REL_Relationships_Con_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This class implements Relationships Autocreation. If you configured Contact fields in Relationships Autocreation, this class inserts a Relationship record based on the configuration settings.</p>
              <p>When you delete a Contact, this class deletes all related Relationship records.</p>
              <p style="margin-bottom:0;">Additionally, if you change the Gender field on Contact, the class updates the Relationship Type per Relationship configuration in <span id="npsp_apex_class_descriptions__guid-3de90858-504e-45d2-8ec7-3c753f8c5613"><a name="npsp_apex_class_descriptions__guid-3de90858-504e-45d2-8ec7-3c753f8c5613"><!-- --></a>NPSP</span> Settings.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">DataImport__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/BDI_DataImportBatchStatus_TDTM.cls" target="_blank">BDI_DataImportBatchStatus_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>When you process a batch that uses the <span id="npsp_apex_class_descriptions__guid-e0c22e00-9880-4546-bb4b-0cb2e8a7749e"><a name="npsp_apex_class_descriptions__guid-e0c22e00-9880-4546-bb4b-0cb2e8a7749e"><!-- --></a>NPSP Data Import</span> Batches object, this class updates the Batch Status field based on the Status of all NPSP Data Import records connected to the batch.</p>
              <p style="margin-bottom:0;"><span id="npsp_apex_class_descriptions__guid-56a96e8f-2bfe-4de3-9b2f-e0af0f8076a2"><a name="npsp_apex_class_descriptions__guid-56a96e8f-2bfe-4de3-9b2f-e0af0f8076a2"><!-- --></a>NPSP Data Import</span> Batches are used by Gift Entry batches and <span id="npsp_apex_class_descriptions__guid-6ee9f9fe-54ae-46a7-87aa-d776733c43bb"><a name="npsp_apex_class_descriptions__guid-6ee9f9fe-54ae-46a7-87aa-d776733c43bb"><!-- --></a>NPSP Data Import</span> records that are connected to an <span id="npsp_apex_class_descriptions__guid-4c263e61-bbbd-4000-89e9-f2f610257248"><a name="npsp_apex_class_descriptions__guid-4c263e61-bbbd-4000-89e9-f2f610257248"><!-- --></a>NPSP Data Import</span> Batch record.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"> DataImportBatch__c </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/BDI_DataImportBatch_TDTM.cls" target="_blank">BDI_DataImportBatch_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This class sets Batch Status on the <span id="npsp_apex_class_descriptions__guid-edc03ee7-5ac9-449b-97e3-455d39d41f54"><a name="npsp_apex_class_descriptions__guid-edc03ee7-5ac9-449b-97e3-455d39d41f54"><!-- --></a>NPSP Data Import</span> Batch object to Open when a new <span id="npsp_apex_class_descriptions__guid-2942d288-2c0c-4127-bd28-f9621c85ea89"><a name="npsp_apex_class_descriptions__guid-2942d288-2c0c-4127-bd28-f9621c85ea89"><!-- --></a>NPSP Data Import</span> Batch record is created.</p>
              <p style="margin-bottom:0;"><span id="npsp_apex_class_descriptions__guid-4ef32c56-3671-4a33-b06a-55f7fb9dd94c"><a name="npsp_apex_class_descriptions__guid-4ef32c56-3671-4a33-b06a-55f7fb9dd94c"><!-- --></a>NPSP Data Import</span> Batches are used by Gift Entry batches and <span id="npsp_apex_class_descriptions__guid-57549cff-5579-479a-8ae1-ac6811085450"><a name="npsp_apex_class_descriptions__guid-57549cff-5579-479a-8ae1-ac6811085450"><!-- --></a>NPSP Data Import</span> records that are connected to an <span id="npsp_apex_class_descriptions__guid-867544ee-7501-4433-ad4c-caf63781bf1c"><a name="npsp_apex_class_descriptions__guid-867544ee-7501-4433-ad4c-caf63781bf1c"><!-- --></a>NPSP Data Import</span> Batch record.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"> Engagement_Plan__c </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/EP_EngagementPlans_TDTM.cls" target="_blank">EP_EngagementPlans_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">When you insert an Engagement Plan, this class inserts related Tasks per the Engagement Plan Template configuration. The class also validates that at least one lookup is populated when creating an Engagement Plan.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Engagement_Plan_Task__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/EP_EngagementPlanTaskValidation_TDTM.cls" target="_blank">EP_EngagementPlanTaskValidation_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This class validates inserted or updated Engagement Plan Tasks to prevent recursion on dependent Tasks. It also ensures that dependent and parent Tasks belong to the same template. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Form_Template__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/BGE_FormTemplate_TDTM.cls" target="_blank">BGE_FormTemplate_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">In Gift Entry, this class prevents a user from deleting a template if it's used for a batch.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">General_Accounting_Unit__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/GAU_TDTM.cls" target="_blank">GAU_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This class supports integration with other Salesforce.org products.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Household__c </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/HH_HHObject_TDTM.cls" target="_blank">HH_HHObject_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This class handles changes to the Household Name, Formal Greeting, and Informal Greeting when you update a Household record. The class is only important in orgs using the One-to-One or Individual Bucket account and the Household object. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Level__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/LVL_Level_TDTM.cls" target="_blank">LVL_Level_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This class validates Level records to ensure that Levels don't overlap or have the same name as other Levels in their hierarchy. The class also ensures that there is no invalid data on amount fields or the Level Field.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Opportunity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/ALLO_Allocations_TDTM.cls" target="_blank">ALLO_Allocations_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This class creates GAU Allocations on the Opportunity by copying from a related Campaign or Recurring Donation, and creates a default GAU (if enabled). This class also updates existing Allocations if you change the Opportunity Amount or Currency. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Opportunity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/CRLP_Rollup_TDTM.cls" target="_blank">CRLP_Rollup_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">When <a href="https://help.salesforce.com/s/articleView?id=sfdo.npsp_customizable_rollups_overview.htm&amp;release=264.0.0&amp;type=5" title="Rolling up donor data is an essential part of fundraising with the Nonprofit Success Pack. And, since every nonprofit is unique, it is especially important that you're able to roll up exactly the data you need, and to the right records.">Customizabel Rollups</a> are enabled, this class implements hard credit rollups. When you insert, update, delete or undelete an Opportunity, the class determines if rollups to the parent Account, Contact and/or General Accounting Unit objects are necessary (based on your rollup settings) and performs the rollup. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"> Opportunity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/HH_OppContactRoles_TDTM.cls" target="_blank">HH_OppContactRoles_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> If Household Contact Roles are enabled in <span id="npsp_apex_class_descriptions__guid-09f17984-460c-4893-acd2-3e425084f190"><a name="npsp_apex_class_descriptions__guid-09f17984-460c-4893-acd2-3e425084f190"><!-- --></a>NPSP</span> Settings, this class creates Opportunity Contact Roles for Household Members upon insert of an Opportunity. Upon update of an Opportunity's Household Account, this class updates Opportunity Contact Roles. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"> Opportunity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/MTCH_Opportunity_TDTM.cls" target="_blank">MTCH_Opportunity_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> When you update an Opportunity's Stage to a Closed/Won Stage, this class queries for Opportunities related through the Matching Gift field, where Matching Gift Status is not Received, and updates their value to Received. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Opportunity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/OPP_CampaignMember_TDTM.cls" target="_blank">OPP_CampaignMember_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This class creates Campaign Members on a related Campaign based on the insert or update of an Opportunity record. The class uses Opportunity Contact Roles marked Primary to determine which Campaign Member to create. The Campaign Member Status is set using Primary Contact Campaign Member Status on the Opportunity or using the <span id="npsp_apex_class_descriptions__guid-f96e4d88-e117-42ab-83d7-64e133fa7886"><a name="npsp_apex_class_descriptions__guid-f96e4d88-e117-42ab-83d7-64e133fa7886"><!-- --></a>NPSP</span> Settings for Campaign Member Responded Status (if Opportunity is Closed/Won) and Campaign Member Non Responded Status (if Opportunity is not Closed Won). </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Opportunity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/OPP_CascadeDeleteLookups_TDTM.cls" target="_blank">OPP_CascadeDeleteLookups_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">When you delete an Opportunity, this class deletes all related GAU Allocation records. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Opportunity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/OPP_OpportunityContactRoles_TDTM.cls" target="_blank">OPP_OpportunityContactRoles_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>On Opportunity insert, this class creates Opportunity Contact Role records. It also updates the Opportunity Name based on Opportunity Naming configuration in <span id="npsp_apex_class_descriptions__guid-7040cd57-af23-42c6-913d-d70aac75aa7d"><a name="npsp_apex_class_descriptions__guid-7040cd57-af23-42c6-913d-d70aac75aa7d"><!-- --></a>NPSP</span> Settings. On Opportunity update, this class syncs changed Honoree fields, as well as Opportunity Contact Role/Primary Contact. </p>
              <p style="margin-bottom:0;">Additionally, this class implements key aspects of <a href="https://help.salesforce.com/s/articleView?id=sfdo.npsp_automated_soft_credits.htm&amp;release=264.0.0&amp;type=5" title="Configure NPSP to create soft credits automatically.">automated soft credits</a>. The class creates Opportunity Contact Roles based on related Relationships, Affiliations, and the Contact Role for Organizational Opps setting in NPSP Settings.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Opportunity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/PMT_Payment_TDTM.cls" target="_blank">PMT_Payment_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> This class performs several operations related to Payments and Opportunities. If Automatic Payment Creation is enabled in <span id="npsp_apex_class_descriptions__guid-b6f778c4-4e7d-414a-9102-7106e9acdf5b"><a name="npsp_apex_class_descriptions__guid-b6f778c4-4e7d-414a-9102-7106e9acdf5b"><!-- --></a>NPSP</span> Settings, this class inserts a Payment record upon insertion of an Opportunity record. Once all Payments are marked Paid, it updates the Opportunity's Stage to Closed/Won. When an Opportunity's Stage updates to Closed/Lost, any unpaid Payments are written off. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Opportunity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/PSC_Opportunity_TDTM.cls" target="_blank">PSC_Opportunity_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This class updates related Partial Soft Credits' Currency if an Opportunity's Currency changes.</p>
              <p style="margin-bottom:0;">This class only applies to orgs using Multiple Currencies.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Opportunity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/RD_RecurringDonations_Opp_TDTM.cls" target="_blank">RD_RecurringDonations_Opp_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> This class handles updates to a Recurring Donation when related Opportunities are inserted or updated. This class updates these Recurring Donations fields: Next Payment Date, Last Payment Date, Paid Amount, and Number of Paid Installments. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Opportunity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/RD2_RecurringDonationsOpp_TDTM.cls" target="_blank">RD2_RecurringDonationsOpp_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This class implements automation for installment Opportunities related to Enhanced Recurring Donations, including <span id="npsp_apex_class_descriptions__elevate"><a name="npsp_apex_class_descriptions__elevate"><!-- --></a>Elevate</span> and multi-currency support.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Opportunity</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/RLLP_OppRollup_TDTM.cls" target="_blank">RLLP_OppRollup_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> This class implements Account and Contact <a href="https://help.salesforce.com/s/articleView?id=sfdo.npsp_rollups_overview.htm&amp;release=264.0.0&amp;type=5" title="Rollup fields are custom fields that display information from other related records, including aggregate totals. To think of this another way, rollup fields allow information from Opportunities or Payments to automatically &quot;roll up&quot; and appear on a related Account, Contact, General Accounting Unit, or Recurring Donation records.">donation rollups</a> when you insert, update, or delete an Opportunity. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">OppPayment__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/ALLO_Allocations_TDTM.cls" target="_blank">ALLO_Allocations_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">In orgs with Payment Allocations enabled, this class creates Allocations and copies data from the related Opportunity, Campaign or Recurring Donation and creates Allocations when Default Allocations are enabled. Also updates existing Allocations if the Payment amount or currency is changed.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">OppPayment__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/CRLP_Rollup_TDTM.cls" target="_blank">CRLP_Rollup_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">When <a href="https://help.salesforce.com/s/articleView?id=sfdo.npsp_customizable_rollups_overview.htm&amp;release=264.0.0&amp;type=5" title="Rolling up donor data is an essential part of fundraising with the Nonprofit Success Pack. And, since every nonprofit is unique, it is especially important that you're able to roll up exactly the data you need, and to the right records.">Customizable Rollups</a> are enabled, this class implements hard credit rollups. When you insert, update, delete or undelete a Payment, the class determines if rollups to the parent Account, Contact and/or General Accounting Unit objects are necessary (based on your rollup settings) and performs the rollup.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">OppPayment__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/PMT_CascadeDeleteLookups_TDTM.cls" target="_blank">PMT_CascadeDeleteLookups_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">When you delete a Payment, this class deletes all related GAU Allocation records. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">OppPayment__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/PMT_Payment_TDTM.cls" target="_blank">PMT_Payment_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This class performs validation that prevents a Payment from having both Paid and Written Off selected at the same time.</p>
              <p style="margin-bottom:0;">The class also sets the Currency of the Payment to the Currency of the related Opportunity.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"> Partial_Soft_Credit__c </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/PSC_PartialSoftCredit_TDTM.cls" target="_blank">PSC_PartialSoftCredit_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> This class handles inserts or updates to Opportunity Contact Roles based on the insert or update of Partial Soft Credit records. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Recurring_Donation__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/ALLO_Multicurrency_TDTM.cls" target="_blank">ALLO_Multicurrency_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>When you update the CurrencyIsoCode on a Recurring Donation, this class updates the CurrencyIsoCode field on all related child GAU Allocations to the same value.</p>
              <p style="margin-bottom:0;">This class only applies to orgs using Multiple Currencies. Advanced Currency Management is not supported.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Recurring_Donation__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/RD_CascadeDeleteLookups_TDTM.cls" target="_blank">RD_CascadeDeleteLookups_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">When you attempt to delete a Recurring Donation, this class checks for any Closed/Won Opportunities and prevents deletion if found. Otherwise, the class deletes the Opportunities, the Recurring Donation Allocations, and its Opportunities' Allocations. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Recurring_Donation__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/RD_RecurringDonations_TDTM.cls" target="_blank">RD_RecurringDonations_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This class inserts, updates, or deletes Opportunities when you insert a Recurring Donation or when you change field data on the Recurring Donation. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Recurring_Donation__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/RD2_RecurringDonations_TDTM.cls" target="_blank">RD2_RecurringDonations_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This class implements automation for Enhanced Recurring Donations including schedule modifications, validation, and various field updates.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Relationship__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/REL_Relationships_TDTM.cls" target="_blank">REL_Relationships_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This class implements reciprocal relationship behavior on Relationship records when you insert, update, or delete Relationship records.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Task</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/EP_TaskDependency_TDTM.cls" target="_blank">EP_TaskDependency_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;"> This class updates Status, Due Date, and sends email for dependent Tasks related to an Engagement Plan when a Task's Status updates to Closed. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Task</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/EP_TaskRollup_TDTM.cls" target="_blank">EP_TaskRollup_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This class updates the Total Tasks and Total Completed Tasks fields on Engagement Plan records when you insert or update the Status field of related Task records. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">User</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://github.com/salesforcefoundation/NPSP/blob/main/force-app/main/default/classes/USER_InActiveUser_TDTM.cls" target="_blank">USER_InActiveUser_TDTM</a>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This class handles the deactivation of a System Administrator by performing the following tasks: </p>
              <ol>
                <li>Sets the Error Notification Recipients to 'All Sys Admins' when set to the deactivated System Administrator.</li>
                <li>Logs an Error record to the Error Log when the deactivated System Administrator is the owner of Scheduled Jobs.</li>
                <li>Sends an email to the org's System Administrators when the deactivated System Administrator is the owner of Scheduled Jobs.</li>
              </ol>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Special thanks to Lexa Koenig, Samuel De Rycke, Steven Hugo, David Habib, and Jess Lopez for their contributions to this document.
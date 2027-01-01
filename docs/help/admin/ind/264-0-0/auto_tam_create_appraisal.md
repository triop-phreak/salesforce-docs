---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fe5fef643b654c0fdf9f30c0798099e4b4f6d53782c621fac1ac11d9fe2ea1c
title: Create Appraisals in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_tam_create_appraisal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_tam_create_appraisal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 021ac6bc4ce82fffb7ca1666ea820d907d4da76ebac2bdb1811b74c3f56a21b4
description: Sales reps can quickly capture information for vehicle appraisals through a simple guided flow. Create appraisal records to store appraisal details of vehicles for trade-in, valuation, or sales.
products:
  - Automotive
release: "264"
---
# Create Appraisals in Automotive Cloud

Sales reps can quickly capture information for vehicle appraisals through a simple guided flow. Create appraisal records to store appraisal details of vehicles for trade-in, valuation, or sales.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74617e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74617e74 ">To create Appraisal records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74617e74 ">Manage Appraisals and Valuations</td>

          </tr>
        </tbody>
      </table>

Make sure your Salesforce admin has added the AppraisalManagementCreateAppraisalCard flexcard to the Lead, Opportunity, Account, Financial Account, or Case record pages.

1. From the App Launcher, find and select **Leads**.
    
    You can also initiate appraisals from the Opportunity, Account, Financial Account, or Case record pages. The Reference Record field on an appraisal is automatically populated based on the type of record where you initiate the appraisal.
2. Open a lead record.
3. On the Request an Appraisal card, click **Create Appraisal**.
4. For Purpose Type, specify the reason for the appraisal.
    
    For example, you can create appraisals for these purposes: sales, valuation, and trade-in. Make sure your admin has added values for this picklist. See [Custom Picklist Values for Appraisal Management](https://help.salesforce.com/s/articleView?id=ind.auto_tam_setup_custom_picklist_values.htm&release=264.0.0&type=5 "Configure picklist values for certain fields on the objects related to Appraisal Management to enable the simple guided appraisal flow to capture vehicle information precisely.").
5. For Validity End Date, select the date until which the appraisal is valid.
6. For Appraiser Type, select whether the appraisal is initiated by a user or a contact.
7. For Appraised By, search for and select a user or a contact.
8. For Fee, enter the fee amount charged by the appraiser.
9. Save your changes.

To add or modify other details for the appraisal, you can edit the appraisal record. For example, you can enter comments for an appraisal. Other fields such as Total Item Final Value, Total Adjustment Value, and Final Appraisal Value are populated automatically based on the associated appraisal items and adjustments.
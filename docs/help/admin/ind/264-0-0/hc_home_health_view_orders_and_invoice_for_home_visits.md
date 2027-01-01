---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44c492f4747e0035465703b0e07a2c4c5e910bbe8c9d25ac16e0afc45a7995b6
title: View Orders and Invoices for Completed Home Health Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_view_orders_and_invoice_for_home_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_view_orders_and_invoice_for_home_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58ab40b1179d0cf22ac793694172407a0b124a8c39661b62ded048ebff4b4309
description: As a clinician, use the automated billing integration to verify service details, travel costs, and inventory used during your visit. Once you mark a visit as completed, the system automatically generates an order and an invoice for the visit. To verify upcoming payments, check the billing schedule under the order details.
products:
  - Health
release: "264"
---
# View Orders and Invoices for Completed Home Health Visits

As a clinician, use the automated billing integration to verify service details, travel costs, and inventory used during your visit. Once you mark a visit as completed, the system automatically generates an order and an invoice for the visit. To verify upcoming payments, check the billing schedule under the order details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited editions of Health Cloud with the Home Health and the Revenue Cloud Advanced license or the Revenue Cloud Billing add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d146029e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146029e62 ">To view orders and invoice:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146029e62 ">Manage Pricing and Billing user permission</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Work Orders**.
2. Select the work order for your home healthcare visit, and change the status to Completed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Marking the status as Completed starts the automated pricing and order generation process.
3. From the App Launcher, find and select **Order Sources**.
4. Select the order source associated with your completed work order.
5. On the Details tab, select the order record.
6. Review the order products to make sure all services, travel, and inventory are accurate.
7. To verify upcoming payments, review the Billing Schedule related list.
8. To see the invoice, click the dropdown menu on the order, and select **Preview Invoice**.
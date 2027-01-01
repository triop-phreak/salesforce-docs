---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19ee458f5129b2ce70ad493e648e5e08581efbf44a08d49bc1a4847ddb789dd9
title: Create Estimates and Orders with Pre-Work Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_prework_estimation_create_estimates_and_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_prework_estimation_create_estimates_and_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6363db9cf995aee49ead2450bce3187fbe889a893ed4b4409759da0546556ef8
description: Service technicians can use the Pre-Work Estimation app page in the Salesforce mobile app to create service estimates, track customer approvals, and create orders.
products:
  - Manufacturing
release: "264"
---
# Create Estimates and Orders with Pre-Work Estimation

Service technicians can use the Pre-Work Estimation app page in the Salesforce mobile app to create service estimates, track customer approvals, and create orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64818e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64818e72 ">To create document templates, create or import OmniScripts, and generate
              documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64818e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">DocGen Designer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64818e72 ">To create or import OmniScripts and generate documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64818e72 ">
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">DocGen Runtime User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64818e72 ">To generate documents using existing OmniScripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64818e72 ">
              <p>OmniStudio User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">DocGen Runtime User</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note To use the Pre-Work Estimation app, we recommend that you use the Mobile Only app. On the home screen of the Salesforce app, tap **Menu** near the bottom of your device. Then tap **App Launcher** and **Mobile Only**.

1. Open the Salesforce mobile app.
2. Tap **Menu**, then tap **Pre-Work Estimation**.
    
    ![Select pre-work estimation app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_pre_work_select_app_mobile.png)
3. Type and select an account, then tap **Next**.
    
    ![Select an account.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_pre_work_select_account_mobile.png)
4. Select a contact for the account, then tap **Next**.
    
    ![Select a contact.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_pre_work_select_contact_mobile.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_tip.png)
    
    Tip To edit a contact’s details, including their email address, use the menu on their contact card. You can also add a contact.
    
    ![Create new contact.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_pre_work_create_new_contact_mobile.png)
5. Enter a product or service name, then tap **Search Product**.
    
    ![Add products.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_pre_work_add_product_mobile.png)
6. To select the products you want to include in the estimate, enter a quantity, and then tap **Select**.
7. Tap **Add Products**.
8. Repeat the steps to add more products or services. You can also add the labor charges or installation charges for the parts and accessories.
9. Tap **Next**.
10. Review the list of added products.
11. Tap **Confirm and Create Order.**
    
    ![Calculate estimate and create order.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_pre_work_create_order_mobile.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note To edit a product quantity, tap **Previous** and search for the product again. To overwrite the existing value, enter the new product quantity. Don’t worry, you won’t lose any of the other products and details that you’ve added to the order. We only update products that you overwrite.
12. To preview the draft order details, tap **View Order Details**.
13. To send an email to the contact with the order details, tap **Email PDF**. This button is displayed only after the order PDF generation is complete.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note If you don’t specify a contact, or select a contact without specifying their email address, the Email PDF button doesn’t show.
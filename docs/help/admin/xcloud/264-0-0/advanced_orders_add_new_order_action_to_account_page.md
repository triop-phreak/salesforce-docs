---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b059908682b0d1b93d5c85e430c6237a66ed36423793869cffa06f88c786ca72
title: Add the New Order Action to the Account Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_add_new_order_action_to_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_add_new_order_action_to_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b60aefbf530a33be7d07a34fb45e0e42c28f428002cf0d6e6c9e834eb53077a8
description: To let telesales reps start an order directly from a customer account, make sure the New Order action is available on the account record page layout in the Service Console for Telesales.
release: "264"
---
# Add the New Order Action to the Account Record Page

To let telesales reps start an order directly from a customer account, make sure the New Order action is available on the account record page layout in the Service Console for Telesales.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d2520e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2520e76 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2520e76 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Action Launcher component exposes the New Order action, which launches the guided order-creation flow.

1. From the App Launcher, find and select **Service Console for Telesales**.
2. Open an account record in the Service Console for Telesales.
3. Click the Setup gear, and then click **Edit Page**.
4. Drag the Action Launcher component onto the canvas where you want the action list to appear.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-advanced_orders-264-0-0-production-enus/ffd56517-9dac-48fc-8ff5-f8646ded748e/images/icon_note.png)
    
    Note Add only one Action Launcher component per Lightning page.
5. In the Properties panel, set the Action Launcher Configuration and select the deployment scoped to the Service Console for Telesales app.
6. Confirm that the New Order action appears in the launcher.
7. Click **Save**, and then click **Activate** if the page is not already assigned as the org default or app-specific record page.
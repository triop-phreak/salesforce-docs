---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a6bac9fc9b2c0f11089b0b449f85f807c97478bbdda3e04077f78e950f97609
title: Configure Account Roles for Orderer Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_configure_account_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_account_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e3d7deee86a2d5e2db1f499387ba82787bdafd4765fd1b20bf1e444e58e2701
description: Configure account roles to set the allowed orderer type (Direct or Indirect) for customer accounts. This setup ensures that telesales reps can select only order specifications that match the customer's authorized orderer type.
release: "264"
---
# Configure Account Roles for Orderer Validation

Configure account roles to set the allowed orderer type (Direct or Indirect) for customer accounts. This setup ensures that telesales reps can select only order specifications that match the customer's authorized orderer type.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4775e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4775e76 ">To configure account roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4775e76 ">Order Capture for Manufacturing</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Account Roles**.
2. Click **New**, or open an existing Account Role record.
3. Enter a name for the account role.
4. For **Allowed Orderer Type**, select the ordering classification.
    
    - **Direct**: The customer places orders directly with the manufacturer.
    - **Indirect**: The customer places orders that are fulfilled through a third-party wholesaler or broker.
5. Save your changes.
6. Assign the AccountRole record to the customer account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-advanced_orders-264-0-0-production-enus/ffd56517-9dac-48fc-8ff5-f8646ded748e/images/icon_note.png)

Note During order creation, the system matches AccountRole.AllowedOrdererType against the AllowedOrdererTypes field on the selected order specification. If the orderer types don't match, the system prevents the order save and displays a validation error.
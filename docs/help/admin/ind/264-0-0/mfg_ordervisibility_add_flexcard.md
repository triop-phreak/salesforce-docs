---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d7cc65c095c4f3442432a8196e7d141dc966d610b85b81e252f009d535cf815
title: Add the Order Visibility Flexcard to Service Console for Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_ordervisibility_add_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_add_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2cd908ddf7f4a85e346b20c7aad5a014fe918a7381a31c46bcd55489d72146a
description: To let customer service representatives quickly access to order information associated with a contact, add the OrderVisibilityOrderSearch flexcard to the Service Console for Manufacturing. You can also add the flexcard to a contact record page.
products:
  - Manufacturing
release: "264"
---
# Add the Order Visibility Flexcard to Service Console for Manufacturing

To let customer service representatives quickly access to order information associated with a contact, add the OrderVisibilityOrderSearch flexcard to the Service Console for Manufacturing. You can also add the flexcard to a contact record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115898e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115898e63 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115898e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Make sure that you added the Order custom field to the Case page layout and the Cases related list to the Order page layout.

1. From the App Launcher, find and select **Service Console for Manufacturing**.
2. Open a contact record in the Service Console for Manufacturing.
3. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/setup_icon.png), and click **Edit Page**.
4. Drag the Flexcard component onto the canvas.
5. In the Properties panel, specify these details.
    
    1. For Flexcard Name, select **OrderVisibilityOrderSearch**.
    2. For Page Type, enter lightning.
    
    ![The Service Console for Manufacturing page in the Lightning App Builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/ordervisibility_serviceconsole.png)
6. Save your changes.
7. Activate the lightning page.
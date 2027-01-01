---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c37e522e3d85ddf150ef2c99f8f72567ad67ee5dc726d2056239dd01700ded0
title: Enable Intelligent Sales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_intelligent_sales_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_intelligent_sales_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 909aa50c1f4c21399e2c1868952481f2566cad23c890ae41fda9a85d9bb2df33
description: Before your users can use Intelligent Sales, you must enable the Intelligent Sales and Visit Inventory Management org prefs in your Salesforce org.
products:
  - Life Sciences
release: "264"
---
# Enable Intelligent Sales

Before your users can use Intelligent Sales, you must enable the Intelligent Sales and Visit Inventory Management org prefs in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118383e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118383e66 ">To configure settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118383e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Inventory Settings in the Quick Find box and select **Inventory Settings**.
2. Set Visit Inventory Management to enabled.
3. Enter Intelligent Sales Settings in the Quick Find box and select **Intelligent Sales Settings**.
4. Set Intelligent Sales to enabled.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note You can create work types to define your visit types from this page. Select work types for inventory projections and cycle counts on this page. It's not necessary to do this now. To learn more, see Set Up Work Types for Visits.
5. Turn on the **Expiring Products Page** and the **Cycle Count Products Page** for the mobile app users.
6. Enter Visit Calendar Settings in the Quick Find box and select **Visit Calendar Settings**.
7. Enable Add Visits to Salesforce Calendar.

Your Salesforce org now has access to the Intelligent Sales app and the Visits data model.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df0837912752059c9409099a8091f63403bfbee97e436b89eb3d8a31194fd20d
title: Configure the Supplier Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/supplier_engagement_configure_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_configure_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db188023319911906a6c4f74de948bb7804ead5508ee7d0f48951b1714fa3b63
description: Configure the portal so that suppliers see the fields and navigation your business process requires, and configure access so suppliers can see their own records.
products:
  - Net Zero
  - Manufacturing
  - Automotive
  - Consumer Goods
release: "264"
---
# Configure the Supplier Portal

Configure the portal so that suppliers see the fields and navigation your business process requires, and configure access so suppliers can see their own records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Supplier Management AddOn license and the External Supplier Management AddOn license, included with Net Zero Cloud and the Manufacturing, Automotive, and Consumer Goods Cloud SKUs (and other industry Cloud SKUs). See <a href="https://help.salesforce.com/s/articleView?id=xcloud.supplier_engagement_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required licenses and permissions for Supplier Engagement, and learn how to assign them.">required licenses and permissions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1073e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1073e67 ">To configure the portal</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1073e67 ">System Administrator</td>

          </tr>
        </tbody>
      </table>

Configuring the supplier profile, permission set, and sharing set also requires Manage Users, Manage Sharing, and Customize Application permissions, in addition to System Administrator.

1. From **Setup**, in the **Quick Find** box, enter **Profiles**, and clone the standard **Partner Community User** profile to create a profile for your supplier portal users.
2. Assign a role to the internal user who owns your Supplier and Sustainability Scorecard records.
    
    Role hierarchy affects which records are shared with external users.
3. Clone the **Suppliers Onboarding to Site** permission set.
    
    On the cloned permission set, update field-level security for the Supplier and Sustainability Scorecard objects to grant Read and Edit access to the fields your suppliers need, and assign the clone to your supplier portal users instead of the original.
4. From **Setup**, in the **Quick Find** box, enter **Digital Experiences**, and then select **Settings**.
    
    Create a sharing set that grants your supplier portal profile Read/Write access to Account records (mapped by Account ID) and Sustainability Scorecard records (mapped through Supplier's Account lookup), so suppliers can see their own data.
5. From **Setup**, in the **Quick Find** box, enter **All Sites**, and then select **All Sites**.
6. Next to your supplier portal site, select **Builder** to open **Experience Builder**.
7. On the Administration tile, select **Members**, and add the profile you created in step 1 so its users can access the site.
8. Review the prebuilt homepage components, Open Requests and All Scorecards.
9. To change which fields suppliers see at a wizard step, select the wizard component, open its properties, and update the field API names listed for that step.
10. Add or remove navigation menu items as needed.
11. Select **Publish**.
12. From the site's administration settings, select **Activate**.

The portal is available to supplier users after you activate and publish it.
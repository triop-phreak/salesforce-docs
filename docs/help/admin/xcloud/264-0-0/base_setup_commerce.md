---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30367f4e4243c0362254b3dbe49b6d66fe77a4e2c3aadc94661bd4db01cde0d9
title: Set Up Commerce for Salesforce Foundations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/base_setup_commerce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.base_setup_commerce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25ace05523e2735df5cd91f1c61b79b984887532ff0a705191a86193de675fe7
description: Assign users access to the Commerce app and features.
products:
  - Cross Cloud
release: "264"
---
# Set Up Commerce for Salesforce Foundations

Assign users access to the Commerce app and features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=xcloud.base_editions.htm&amp;release=264.0.0&amp;type=5" title="Salesforce Foundations is included in supported editions of select Salesforce Clouds. This topic provides information about the editions and Clouds that support Foundations.">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2997e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2997e38 ">To assign user permissions and set up Pay Now</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2997e38 ">Permissions vary by task. Verify the permissions required in related Salesforce
              documentation.</td>
          </tr>
        </tbody>
      </table>

If you prefer using permission sets instead of permission set groups, assign the Commerce Starter App and Payments Administrator permission sets.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-base-264-0-0-production-enus/3254a0bc-4b3d-4c4a-9d98-9ce415bf7863/images/icon_note.png)

Note

Commerce Store is available only in the U.S. Pay Now isn't available to Salesforce customers in India, Brazil, and Japan.

## Configure Commerce Store and Pay Now

Auto-configure your org for Commerce and set up your online store and Pay Now.

1. Verify Data Cloud is set up.
    
    See [Set Up Data Cloud](https://help.salesforce.com/s/articleView?id=xcloud.base_setup_data_cloud.htm&release=264.0.0&type=5 "After the required products for Salesforce Foundations are added, you’re ready to set up Data Cloud for Salesforce Foundations.").
2. Verify the Marketing app and required email settings are set up in your org.
    
    See [Set Up Marketing](https://help.salesforce.com/s/articleView?id=xcloud.base_setup_marketing.htm&release=264.0.0&type=5 "Configure the required email settings and give users access to the Marketing app.")
    
    Data Cloud and Marketing tools enable order confirmation in Commerce.
3. Assign the Commerce User or General User permission set group to users.
    - If Quick Settings is turned on, see [Assign Standard Permission Set Groups from Quick Settings](https://help.salesforce.com/s/articleView?id=xcloud.base_assign_quick_settings.htm&release=264.0.0&type=5 "In Quick Settings, assign permission set groups in a few clicks.").
    - If you want to assign permissions from Setup, see [Assign Permission Set Groups to Users](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_assign.htm&type=5&language=en_US).
4. Configure your online store.
    1. Use Commerce Setup Assistant to auto-configure your org for Commerce.
        
        See [Commerce Setup Assistant](https://help.salesforce.com/s/articleView?id=commerce.comm_csa_automations.htm&language=en_US).
    2. Follow the guided setup provided by the Store Setup Assistant to set up your direct-to-consumer (D2C) online store.
        
        See [Set Up an Online Store](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_setup_onlinestore.htm&type=5&language=en_US)
5. Configure Pay Now.
    
    Follow the guided setup to complete your Stripe merchant account, define payment methods, and brand your Pay Now page with your logo. See [Set Up Pay Now](https://help.salesforce.com/s/articleView?id=xcloud.starter_prosuite_setup_paynow.htm&type=5&language=en_US).

## Add Payment Links Component to the Opportunities Page

With Pay Now, when an opportunity closes you can generate secure payment links for customers from the Opportunity page. Add the Payment Links component to the Opportunities page.

1. From Setup, in the Quick Find box, enter App Builder, then select **Lightning App Builder**.
2. Select **Edit** for the Opportunity Record Page - Three Column page.
3. Drag the **Dynamic Related List–Single** component onto the page.
4. Select the **Dynamic Related List–Single** component on the record page.
    1. In the properties pane, select **Use This Opportunity** for the Parent Record.
    2. Select **Payment Links** for the Related List.
        
        The remaining property values populate automatically.
5. Save your changes.
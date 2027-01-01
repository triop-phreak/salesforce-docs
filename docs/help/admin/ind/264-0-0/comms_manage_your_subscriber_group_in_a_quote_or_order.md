---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce7983a9bfbf89cf7c21e7d9c6529c4b8422dc90e63e31c052a0515907e97958
title: Manage Your Subscriber Group in a Quote or Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_manage_your_subscriber_group_in_a_quote_or_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_manage_your_subscriber_group_in_a_quote_or_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df814368da10254163afd5585c24b19da4534c4a2b9d903a0f17f1edb1df0316
description: Groups are useful when you have a large number of subscribers who need the same products. Create a group of subscribers and apply the same configurations to an entire set without applying the offer to each subscriber individually. This streamlines the process when multiple subscribers need the same configuration, improving the scalability and performance of quote line items or order line items.
products:
  - Communications
release: "264"
---
# Manage Your Subscriber Group in a Quote or Order

Groups are useful when you have a large number of subscribers who need the same products. Create a group of subscribers and apply the same configurations to an entire set without applying the offer to each subscriber individually. This streamlines the process when multiple subscribers need the same configuration, improving the scalability and performance of quote line items or order line items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11067e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11067e69 ">To manage groups and configure offers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11067e69 ">
              <p style="margin-bottom:0;">CME Sales Features</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11067e69 ">To browse catalogs and assign products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11067e69 ">Manage Product Catalog</td>

          </tr>
        </tbody>
      </table>

Create groups to suit your requirements, simplifying your quote or order process. Use groups to:

- Add a list of subscribers to a single group.
- Apply specific offer configurations to multiple subscribers at one time.

For example, a sales rep at Global Corp received a request from a customer to add the same mobile plans to multiple subscribers. The sales rep creates a group for the subscribers and configures the same product to the entire set of subscribers in the group without cloning the product for each subscriber individually.

## Add Subscribers to a Group

After you add a list of subscribers to a quote or order, organize subscribers into groups. Add subscribers to an existing group or create a group. Also, you can add the same subscriber to multiple groups. Then, apply the same configuration to an entire set of subscribers in the group.

1. Select the subscribers and click **Manage Group**.
2. To add the subscribers to an existing group.
    
    1. Select **Add to an existing group**.
    2. Select the group name.
    3. Save your changes.
    4. Select Add to an existing group.
    
    The subscribers are added to the existing group.
3. To create a group and add the subscribers to it.
    
    1. Select **Create group**.
    2. Enter the group name.
    3. Save your changes.
    
    The subscribers are added to the new group.

## Create an Empty Subscriber Group

Create a subscriber group with an expected number of subscribers without adding actual subscriber data. Perform all operations on this group similar to the operations that you perform on any other group.

For example, when a company expands and opens a branch, such as in the United Kingdom, a common task is to secure mobile plans for employees. Due to GDPR requirements, employee names can't be provided. Instead, the company provides a list with the number of employees per role. Then you create groups for every role and quote specific plans for their needs.

1. On the Subscribers tab, click **Manage Group**.
2. Select **Create Group**.
3. Enter a name for the subscriber group.
4. Enter the expected number of subscribers in a group for group recipient quantity.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note The value of Group Recipient Quantity must be within the range of 1 and 800.
5. Save your changes.
    
    An empty subscriber group is created with an expected number of subscribers, called the Group Recipient Quantity. Then add actual subscribers to this group. The number of subscribers actually added is known as the Recipient Count.
6. Update the subscriber quantity of an empty group.
    1. On the quote or order record page, click the **Subscribers** tab.
    2. Go to **View**, and click your group name in the View by Group section.
    3. Click ![Options for Subscriber](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/locations_dropdown_option.png), and then select **Edit Recipient Quantity**.
    4. Enter the required recipient quantity.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
        
        Note The value of the updated recipient quantity must be within the range of 1 and 800.
    5. Save your changes.

## Remove Subscribers from a Group

Remove one or more subscribers from a group when you want these subscribers to have a different offer or configuration.

1. On the quote or order record, click the **Subscribers** tab.
2. Go to **View**, and click your group name in the View by Group section.
3. Select the subscribers from the list, click ![Options for Subscriber](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/locations_dropdown_option.png), and then select **Remove Subscribers**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note If products are assigned to the selected subscribers, you must first remove any products that are assigned to the subscribers.
4. Click **Remove** in the confirmation dialog.
    
    The subscribers are removed from the group.

## Remove a Subscriber Group from a Quote or Order

Remove a group when all subscribers have been moved to other groups or the group is no longer needed. When you remove a group, the subscribers aren’t deleted and they remain in your quote or order but are no longer grouped. Make sure that products aren't assigned to the subscribers in the group.

1. On the quote or order record, click the **Subscribers** tab.
2. Go to **View**, and click your group name in the View by Group section.
3. Click ![Options for group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/locations_dropdown_option.png), and then select **Remove Group**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note If products are assigned to the selected group, you must first remove any products that are assigned to the group.
4. Click **Remove** in the confirmation dialog.
    
    The group is removed from the quote or order.

## Delete Subscriber from a Quote or Order

Delete a subscriber from your quote or order if the subscriber is no longer needed.

1. On the quote or order record, click the **Subscribers** tab.
2. Select the subscriber from the list, click ![Options for Subscriber](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/locations_dropdown_option.png), and then select **Delete**.
3. Click **Delete** in the confirmation dialog.
    
    The subscriber is removed from the quote or order.

## Assign Products to a Subscriber Group

Assign products from a catalog to a group. After assigning the products to a group, the products are associated with all subscribers in the group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note On the Subscribers tab of the quote record page, the **Assigned** toggle doesn't show subscribers that have offers assigned through a group. The subscribers directly associated with the offer are displayed.

1. On the quote or order record, click the **Subscribers** tab.
2. Go to **View**, and click your group name in the View by Group section.
3. Select the group and click **Browse Catalogs**.
4. If you’ve not selected the price book before, select your price book and click **Save**.
5. Select the required catalog from the catalogs list, and click **Next**.
6. In the browse products list, enter the required quantity for the product, and then click **Add** next to the product. You can add more than one product.
7. Save your quote or order.
    
    The products are assigned to the subscriber group.
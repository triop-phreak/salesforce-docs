---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68bf171986b1b3c18ebfc9ad5c4ebe22266d166598d6eec59883ed007dabbe76
title: Manage Your Subscriber Group in a Quote or Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_b2b_manage_your_subscriber_group_in_a_quote_or_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_manage_your_subscriber_group_in_a_quote_or_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 233c946d366910c9a46be14bb553b6b307f0f309f3d30573f36f5896b0f255a9
description: Groups are useful when you have a large number of subscribers who need the same products. Create a group of subscribers and apply the same configurations to an entire set without applying the offer to each subscriber individually. This streamlines the process when multiple subscribers need the same configuration, improving the scalability and performance of quote line items or order line items.
products:
  - Media
release: "264"
---
# Manage Your Subscriber Group in a Quote or Order

Groups are useful when you have a large number of subscribers who need the same products. Create a group of subscribers and apply the same configurations to an entire set without applying the offer to each subscriber individually. This streamlines the process when multiple subscribers need the same configuration, improving the scalability and performance of quote line items or order line items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28191e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28191e69 ">To manage groups and configure offers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28191e69 ">
              <p style="margin-bottom:0;">CME Sales Features</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28191e69 ">To browse catalogs and assign products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28191e69 ">Manage Product Catalog</td>

          </tr>
        </tbody>
      </table>

Create groups to suit your requirements, simplifying your quote or order process. Use groups to:

- Add a list of subscribers to a single group.
- Apply specific offer configurations to multiple subscribers at one time.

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

1. On the Subscribers tab, click **Manage Group**.
2. Select **Create Group**.
3. Enter a name for the subscriber group.
4. Enter the expected number of subscribers in a group for group recipient quantity.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note The value of Group Recipient Quantity must be within the range of 1 and 800.
5. Save your changes.
    
    An empty subscriber group is created with an expected number of subscribers, called the Group Recipient Quantity. Then add actual subscribers to this group. The number of subscribers actually added is known as the Recipient Count.
6. Update the subscriber quantity of an empty group.
    1. On the quote or order record page, click the **Subscribers** tab.
    2. Go to **View**, and click your group name in the View by Group section.
    3. Click ![Options for Subscriber](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_slm_locations_dropdown_option.png), and then select **Edit Recipient Quantity**.
    4. Enter the required recipient quantity.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
        
        Note The value of the updated recipient quantity must be within the range of 1 and 800.
    5. Save your changes.

## Remove Subscribers from a Group

Remove one or more subscribers from a group when you want these subscribers to have a different offer or configuration.

1. On the quote or order record, click the **Subscribers** tab.
2. Go to **View**, and click your group name in the View by Group section.
3. Select the subscribers from the list, click ![Options for Subscriber](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_slm_locations_dropdown_option.png), and then select **Remove Subscribers**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note If products are assigned to the selected subscribers, you must first remove any products that are assigned to the subscribers.
4. Click **Remove** in the confirmation dialog.
    
    The subscribers are removed from the group.

## Remove a Subscriber Group from a Quote or Order

Remove a group when all subscribers have been moved to other groups or the group is no longer needed. When you remove a group, the subscribers aren’t deleted and they remain in your quote or order but are no longer grouped. Make sure that products aren't assigned to the subscribers in the group.

1. On the quote or order record, click the **Subscribers** tab.
2. Go to **View**, and click your group name in the View by Group section.
3. Click ![Options for Subscriber](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_slm_locations_dropdown_option.png), and then select **Remove Group**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note If products are assigned to the selected group, you must first remove any products that are assigned to the group.
4. Click **Remove** in the confirmation dialog.
    
    The group is removed from the quote or order.

## Delete Subscriber from a Quote or Order

Delete a subscriber from your quote or order if the subscriber is no longer needed.

1. On the quote or order record, click the **Subscribers** tab.
2. Select the subscriber from the list, click ![Options for Subscriber](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_slm_locations_dropdown_option.png), and then select **Delete**.
3. Click **Delete** in the confirmation dialog.
    
    The subscriber is removed from the quote or order.

## Assign Products to a Subscriber Group

Assign products from a catalog to a group. After assigning the products to a group, the products are associated with all subscribers in the group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note On the Subscribers tab of the quote record page, the **Assigned** toggle doesn't show subscribers that have offers assigned through a group. The subscribers directly associated with the offer are displayed.

1. On the quote or order record, click the **Subscribers** tab.
2. Go to **View**, and click your group name in the View by Group section.
3. Select the group and click **Browse Catalogs**.
4. If you’ve not selected the price book before, select your price book and click **Save**.
5. Select the required catalog from the catalogs list, and click **Next**.
6. In the browse products list, enter the required quantity for the product, and then click **Add** next to the product. You can add more than one product.
7. Save your quote or order.
    
    The products are assigned to the subscriber group.
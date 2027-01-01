---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca3f911198f045bf221fb0742ee403f0ad204c65c3d4b87bebac1ee8b660f60c
title: Modify or Delete Locations and Subscribers in an Enterprise Quote or Enterprise Order (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_modify_locations_or_subscribers_in_a_quote_for_enterprise_sales_management_56091.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_modify_locations_or_subscribers_in_a_quote_for_enterprise_sales_management_56091.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a5676c89552321127e0c5190dd4768b146a674e6d86a9277ce6aa9c0b3e0d4e
description: After you've added locations or subscribers, you can update the entries in Enterprise Sales Management. Update location or subscriber details at any time before you create an order.
products:
  - Communications
release: "264"
---
# Modify or Delete Locations and Subscribers in an Enterprise Quote or Enterprise Order (Managed Package)

After you've added locations or subscribers, you can update the entries in Enterprise Sales Management. Update location or subscriber details at any time before you create an order.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

To update details of a location or a subscriber in a quote or order:

1. On the enterprise quote page or enterprise order page, click the **Location** or **Subscriber** tab depending on whether you want to edit a location or a subscriber.
    
    By default, the Location page displays the following fields, which you can update:
    
    - Street Address
    - State
    - Postal Code
    - Country
    - City
    
    By default, the Subscriber page displays the following fields, which you can update:
    
    - Title
    - State
    - Last Name
    - First Name
    - Email
    - City
    
    If you modified the fields sets, the fields displayed here would depend on the changes you made.
2. Hover over the value that you want to change until the pencil icon is displayed.
3. Click the pencil icon to insert your cursor in the field, and make the required updates.
4. When you're done, click outside the field.
    
    Your changes are saved to the enterprise quote or enterprise order. If you're viewing quote members or order members by groups using one of the default groups, quote members or order members are automatically moved to the appropriate group. For example, if you are viewing subscribers grouped by city and you modify the city of a subscriber, the subscriber is immediately moved to an appropriate group or to a new group, based on the new value of their city.
    
    To delete a location or subscriber in a quote or order, select the appropriate action from the menu for that row.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note To delete assigned offers as well, select **Also delete assigned offers**, and then click **Delete**. To only delete members and retain their assigned offers, deselect **Also delete assigned offers**, and then click **Delete**.

## Delete Members in Bulk

Delete subscribers or locations in bulk, instead of one by one.

1. Go to the relevant enterprise quote or enterprise order.
2. Go to the Subscriber tab or Location tab.
3. Select the subscribers or the locations to delete, and then click the delete icon ![delete icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_bulk_deletion_button.png).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note All offers associated with deleted subscribers and locations are dissociated. The deletion process is asynchronous, and you can't perform other operations till it's complete.
4. To delete assigned offers as well, select **Also delete assigned offers**, and then click **Delete**. To only delete members and retain their assigned offers, deselect **Also delete assigned offers**, and then click **Delete**.
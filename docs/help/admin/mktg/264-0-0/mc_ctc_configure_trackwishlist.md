---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8eb50b010f23d883237fe1b2e314b4cad215a03bdbeb354c81f613b2d01ef8fd
title: Configure trackWishlist for Behavioral Triggers and Collect Tracking Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ctc_configure_trackwishlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ctc_configure_trackwishlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f4b05648e523f9dd017d9e933cb997d6e27918ce0880514bebfa570e582f595
description: To store customer wishlists for items on your site, set up Collect Tracking Code with trackWishlist. Consult your web developer to configure Collect Tracking Code in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Configure trackWishlist for Behavioral Triggers and Collect Tracking Code

To store customer wishlists for items on your site, set up Collect Tracking Code with trackWishlist. Consult your web developer to configure Collect Tracking Code in Marketing Cloud Engagement.

1. Copy this script.
    
    ```
    <script type="text/javascript">
       _etmc.push(["setOrgId", "MID"]);
       _etmc.push(["trackWishlist", {
          "items" : ["INSERT_ITEM_1", "INSERT_ITEM_2", "INSERT_ITEM_3"],
          "skus" : ["INSERT_UNIQUE_ID_1", "INSERT_UNIQUE_ID_2", "INSERT_UNIQUE_ID_3"
    </script>
    ```
    
    Match the value sent for "INSERT\_ITEM" to the Product Code catalog field if you include a catalog file with your Personalization Builder implementation. Each subsequent trackWishlist call replaces the contact’s wishlist data. If you want the contact’s entire wishlist to persist, include all items in each call.
2. To customize it, replace "INSERT\_ITEM\_X" with dynamic code for the unique identifier of the item rated.
3. To pull in the unique child identifier for the item rated, replace "INSERT\_UNIQUE\_ID" with the dynamic code.
4. Paste the modified script in the header code on the pages where users manage their wishlist.
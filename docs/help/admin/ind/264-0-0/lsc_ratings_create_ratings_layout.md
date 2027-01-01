---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6378ad700a411b66e18a0ac7522b6c422097caa89ae3bab3a92b014d28512cf
title: Create a Ratings Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_ratings_create_ratings_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_ratings_create_ratings_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afaf31220b0daf00e2f69723eef950957b2f2732bd25789729a27aff82acf8a9
description: In the Life Sciences Cloud for Customer Engagement web and mobile app, rating layouts visually represent ratings on an account's record page. Create a rating layout and add rating fields at various levels, including account, territory, product, team, or address. These layouts make sure that users see only the ratings relevant to their role and permissions.
products:
  - Life Sciences
release: "264"
---
# Create a Ratings Layout

In the Life Sciences Cloud for Customer Engagement web and mobile app, rating layouts visually represent ratings on an account's record page. Create a rating layout and add rating fields at various levels, including account, territory, product, team, or address. These layouts make sure that users see only the ratings relevant to their role and permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94375e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94375e66 ">To set up and configure Ratings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94375e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Life Sciences Commercial**.
2. Click **Admin Console**
3. In the Life Sciences Customer Engagement Setup page, click **Ratings**.
4. On the Ratings Layouts page, click **New Layout**.
5. Enter the name for your layout, and click **Create**.
6. Enter the details for a new rating.
    1. In the layout builder, click ![Create Ratings icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_ratings_layout_create_icon.png) next to the Ratings label.
    2. From the dropdown list, select the object the rating applies to.
        
        For example, Account, Territory, Product or Team.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note For team-based ratings, if a user belongs to multiple groups, you can ensure a specific group's ratings remain visible by populating the PrimaryUser field in the UserAdditionalInfo object.
    3. In the Display Type section, choose how the rating should appear on the layout.
        
        Based on your selection, a dialog box shows additional options, such as Field, Show Percentage Change, Ranges, or Format.
    4. Complete the required fields, including the source field and a custom name for the rating.
    5. Save your changes.
7. Add fields from the selected object to the ratings layout.
    1. To add the fields to the layout, click the available fields listed under the Ratings section in the pane.
    2. On the layout canvas, drag and position the rating cards on the layout as needed.
    3. Hover over the rating card and click ![Ratings resize icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_ratings_resize_icon.png) to adjust its size.
    4. When you add product ratings, they appear grouped under the Ratings column at the bottom. The layout supports one column per product.
        
        Similarly, drag and arrange team ratings within the appropriate column in the layout.
8. Reorder columns within the ratings card.
    1. Hover over the section you want to rearrange.
    2. Click ![Life Sciences Cloud for Customer Engagement app gear icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/experience_cloud_settings_gear_icon.png).
    3. Drag the columns to reposition them as necessary.
    4. To close the configuration pane and return to the layout builder, click ![Ratings collapse icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_ratings_arrow_icon.png).
9. To remove a rating from the layout, click ![Ratings close icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_rating_cross_icon.png) on the rating card.
10. Save your changes.

The layout is created in the admin console. Next, configure object schema to activate supported objects for Ratings and generate a metadata cache to make this layout available in the mobile app.
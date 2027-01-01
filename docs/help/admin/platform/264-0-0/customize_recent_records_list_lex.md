---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f8e51230873f7021bc3aeae781b5d0634ef13cba9a25410e9b920eb682faf6a
title: Select Which Fields Appear in the Recently Viewed List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_recent_records_list_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_recent_records_list_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9761a355c9e935906ec8171c22073ab42dbf4a7e523750998d9f892c31cee7af
description: As a Salesforce admin, you can customize the Recently Viewed list that appears on the Setup home page for most standard and custom objects. Choose and order the fields to display so that your users see the information that’s most important for your company.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Select Which Fields Appear in the Recently Viewed List

As a Salesforce admin, you can customize the Recently Viewed list that appears on the Setup home page for most standard and custom objects. Choose and order the fields to display so that your users see the information that’s most important for your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d204974e85">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204974e85 ">To customize recent records list</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204974e85 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note These steps work in Lightning Experience. If you see the App Launcher icon (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/app_launcher_icon.png)) on the left side of the navigation bar at the top of your screen, you're in Lightning Experience. If not, you're in Salesforce Classic.

For most list views, your users can select which fields to display and how to order the view columns. However, they can’t edit the recent records quick list on object home pages. Only Salesforce admins can select and order the fields to display for the recent records quick list. Admins can’t make any other changes to this default list.

1. From Setup, at the top of the page, select **Object Manager**.
2. Click the label name of the object for the Recently Viewed list you want to modify.
3. From the menu of links at the top of the page, click **Search Layouts**.
4. In the far right of the Search Results row, click ![icon\_list\_item\_dropdown\_action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_icon_action_list_item_dropdown.png) and select **Edit**.
    
    Recently viewed lists use the Search Results search layout in Lightning. In Classic, recently viewed lists use the Tab search layout.
5. To add columns to the Recently Viewed list, select one or more fields from Available Fields and click **Add**. To remove columns, select one or more fields from Selected Fields and click **Remove**.
6. Order columns by selecting one or more fields from Selected Fields and clicking **Up** or **Down**.
7. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example Your users collaborate on opportunities. To make it easy to see who worked on a recent opportunity last, select **Last Modified By** from the Available Fields list. Click **Add** to move it to Selected Fields. Now this information appears on the Recently Viewed list on the Opportunities home page.

In the Salesforce mobile app, the Recently Viewed list is the same list view as the desktop list view, with a few differences.

- The Recently Viewed list shows up to two fields for each record. To see more than two fields, tap ![3 horizontal line icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/s1_list_views.png).
- The fields shown come from the search results layout for the object. Any user with the Edit user permission for an object can add up to 10 fields. On desktop, go to **Setup** | **Customize** | **{Object Name}** | **Search Layouts** | **Search Results**. A user’s changes also affect which fields are shown on the search results page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note In the Salesforce mobile app, a Recent list appears below the list views on an object’s home page. It’s an automatically generated list of recently accessed records. It isn’t a list view and can’t be modified.
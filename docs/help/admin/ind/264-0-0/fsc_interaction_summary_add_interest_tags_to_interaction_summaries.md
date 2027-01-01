---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c13aa6e5e9c0fde8053a1cb90341630fa9380235968821f56d88e4078f1a715c
title: Add Interest Tags to Interaction Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_interaction_summary_add_interest_tags_to_interaction_summaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summary_add_interest_tags_to_interaction_summaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16dee3c3e7023de8f26618611d933f96799720282c5128e935ba25b909181276
description: Your users can add interest tags to interaction summaries. Instead of sifting through meeting notes to find relevant interactions, your users can filter interaction summaries by interest tags to quickly find the required interactions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add Interest Tags to Interaction Summaries

Your users can add interest tags to interaction summaries. Instead of sifting through meeting notes to find relevant interactions, your users can filter interaction summaries by interest tags to quickly find the required interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_interaction_summaries_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and permissions for Interaction Summaries. Then learn about how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1762e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1762e64 ">To add interest tags to interaction summaries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1762e64 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR Financial Services Cloud Foundations OR FSC
                Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

## Enable and Set Up Interest Tags

Before you can add interest tags to interaction summaries, enable Topics, Interest Tags, and complete the following setup tasks.

1. Enable Topics for the Interaction Summary object.
    
    See [Enable Topics for Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_topics_for_objects.htm&type=5&language=en_US).
2. Assign Interest Tags permissions to profiles and then create and assign a permission set.
    
    See [Assign Interest Tags Permissions to Users](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_interest_tags_permissions_to_users.htm&type=5&language=en_US).
3. Enable the setting that turns on Interest Tags.
    
    See [Enable Interest Tags](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_interest_tags.htm&type=5&language=en_US).
4. Create tag categories to organize the tags you want to use on your interaction summaries.
    
    See [Create Tag Categories](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_tag_categories.htm&type=5&language=en_US).
5. Create interest tags to assign to interaction summaries.
    
    See [Create Interest Tags](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_interest_tags.htm&type=5&language=en_US).
6. Add the Interest Tags component to the Interaction Summary record pages so that your users can search for and assign interest tags to client records.
    
    See [Add the Interest Tags Component to Record Pages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_interest_tag_component.htm&type=5&language=en_US).

## Assign Interest Tags to Interaction Summaries

On the interaction summary record pages where you added the Interest Tags component, your users can assign interest tags to capture client needs, interests, and prospect opportunities.

1. On the Interest Tags component, click **All Tag Categories**, and then select a tag category by which you want to filter.
2. Enter an interest tag name, and then press Enter to search.
3. To add an interest tag, select the required tag.
    
    All interest tags that are assigned to the record are organized by tag categories.
    
    ![Interest Tags Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/interaction_summaries/images/238_rn_fsc_interest_tags_component.png)

## Assign Interest Tags by Using the Interaction Summaries Component

When you add the Interaction Summaries component to the account record page or home page, your users can assign interest tags to interaction summary records from the component itself. To quickly find the required interactions, users can also filter interaction summaries by interest tags.

1. On the Interaction Summaries component, click the interest tags icon ( ![Interest Tags Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/interaction_summaries/images/fsc_admin_interaction_summaries_interest_tag_icon.png)) for the interaction summary record for which you want to assign interest tags.
2. Enter an interest tag name, and then press Enter to search.
3. Select an interest tag to add. All interest tags that are assigned to the record are organized by tag categories.
4. If the tag with the entered name doesn’t exist, press Enter to create an interest tag with that name, and then assign it to the interaction summary record
    1. Enter a tag name and description.
    2. Select a tag category.
    3. Save your changes.
        
        This step assigns the new interest tag to the interaction summary record.
5. To filter interaction summaries by interest tags:
    
    1. At the upper-right corner of the component, click the filter by interest tag icon (![Interest Tags Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/interaction_summaries/images/fsc_admin_interaction_summaries_interest_tag_icon.png)).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/images/icon_note.png)
        
        Note Interest tags filter is available on Interaction Summaries only when you add the Interaction Summaries component to a two-thirds or more available width region on a page.
    2. Search for and select interest tags based on which you want to filter interaction summary records.
    3. Click **Apply**.
    
    ![Interest Tags on Interaction Summaries Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-interaction_summaries-264-0-0-production-enus/f8c58271-3f31-48d4-83fb-7fb7cf475eb6/interaction_summaries/images/fsc_admin_interaction_summary_component_interest_tags.png)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d5c26ba6aae0d828a603f8689a5859ce5deea37e9eee5b49a253aef02e337f4
title: Personalize the Navigation Bar in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_userdisplay_tabs_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_userdisplay_tabs_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fcfa3081b96a120a97359c61dc6629e808db07cde3520c4f6792cb04887fad3
description: Customize an app’s navigation bar so that the user interface suits the unique way you work. You can add and reorder items, and rename or remove items you’ve added.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Personalize the Navigation Bar in Lightning Experience

Customize an app’s navigation bar so that the user interface suits the unique way you work. You can add and reorder items, and rename or remove items you’ve added.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Admins define which default items are available in an app’s navigation bar, but you can change certain parts of the user interface on your own. You can add items to the navigation bar, and rename or remove the items you add. You can’t rename or remove default items that your admin specified for the app, including any custom or standard objects.

Watch the video to see how. [![Watch Video Demo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/play_btn.png) Personalize Navigation in Lightning Experience (English Only)](https://salesforce.vidyard.com/watch/JgMPthKFTK68JeZpjx8MXH)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note Customizations made to the navigation bar in a Lightning app sync to the Salesforce mobile app navigation menu for that Lightning app. Customizations made to the navigation menu in the Salesforce mobile app sync to the desktop version of that app.

1. To make multiple updates to the navigation bar, click the pencil icon.
    
    ![Edit button in the nav bar.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/lex_edit_nav.png)
    
    1. To reorder the items already in your navigation bar, drag them.
    2. To rename items in your navigation bar, click the pencil icon next to the item you want to rename. You can’t rename items that your admin has specified for the app.
    3. To remove items from your navigation bar, click the **x** next to the item. You can’t remove items that your admin has specified for the app.
    4. To add items to your navigation bar, click **Add More Items**. Search through your favorites or all available items in your org, and choose what to add. After you make your selections, you can reorder or remove items before saving your changes. You can’t rename or remove items that your admin has specified for the app.
        
        ![Review your changes to the nav bar.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/lex_changed_nav_bar.png)
2. To make a few changes in the navigation bar.
    
    1. If you want reorder tabs, drag tabs around the navigation bar.
    2. If you're viewing a page, such as a list or dashboard, and want to add it to the navigation bar, create a temporary tab. To create a temporary tab, select **Open in New Tab** in the current tab’s dropdown menu. To permanently add the tab to the navigation bar, select **Add to Nav Bar** from the temporary tab’s dropdown menu.
        
        ![Open in new tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/lex_temp_tab_add.png)
        
        ![Add to Nav Bar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/lex_add_temp_tab.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note Temporary tabs open when you open an item that doesn’t have a parent object already in the navigation bar. For example, if you open a contract record or contract list, it opens under Contracts if Contracts is available in the navigation bar. If Contracts isn’t available, the record or list opens as a temporary tab.
    
    The asterisk to the left of the item name indicates that it’s a temporary tab. The temporary tab is removed from the navigation bar when you close it, log out of Salesforce, or switch to a different app.

#### See Also

- [Personalized Navigation Considerations](https://help.salesforce.com/s/articleView?id=xcloud.user_userdisplay_tabs_lex_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when personalizing an app’s navigation bar in Lightning Experience.")
- [Personalize the Navigation Menu for Lightning Console Apps](https://help.salesforce.com/s/articleView?id=service.console_lex_personalize_nav.htm&type=5&language=en_US)
- [Customize a Lightning App Navigation Menu in the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_customize_lex_app.htm&type=5&language=en_US)
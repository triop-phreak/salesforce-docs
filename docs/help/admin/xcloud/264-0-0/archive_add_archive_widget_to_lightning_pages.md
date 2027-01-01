---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfe91abf961da000c933bcbb179d75c4062b89a51f53118ee70549b88cb8040b
title: Add the Archive Component to Lightning Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_add_archive_widget_to_lightning_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_add_archive_widget_to_lightning_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0be03669b22a5f207041749e066a7a96b545440d5e1bf759ba769a9f6b347af
description: Add an Archive component to Lightning Experience record pages by using one of these procedures.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Add the Archive Component to Lightning Pages

Add an Archive component to Lightning Experience record pages by using one of these procedures.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note For more information on Lightning pages, see [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US).

## Create a Custom Tab

1. In Lightning App Builder, open the record page where you want to add the Archive component. Select the Tabs component, and then click **Add Tab**.
2. For **Tab Label**, select **Custom**, and then enter a label, for example, Archive.
3. Drag one of the Archive components under Standard Components from the left menu to the new tab.
4. Complete the Default Child Objects as required.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)
    
    Important A child object appears in **Archive component search** only if a policy exists for it.
5. Save your work.
6. Click **Activation**.
    
    Your users see the results as you defined them, with an overview of the total number of archived records.
    
    To expand the results, click a component.
    
    For example, to let Customer Support users view archived Cases through the Archive Single Objects component, set Case as the default child object. Only users with a Customer Support profile can see the component.

## Add the Archive Component to a Record Page

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important In Lightning Experience, don't embed the Archive component in a custom Aura component or Lightning web component. Add it directly to the record page. For more information, see [Archived Related Records on Lightning Record Pages](https://help.salesforce.com/s/articleView?id=xcloud.archive_show_related_records_for_custom_component.htm&release=264.0.0&type=5 "The Archive component shows archived child records, such as Cases, on a parent record, such as an Asset, by using the context of the Lightning record page where you place it.").

Open or create a Lightning record page, and then add the Archive component to it. For instructions, see [Create a Lightning Record Page for Archived Child Records](https://help.salesforce.com/s/articleView?id=xcloud.archive_create_record_page_for_archived_records.htm&release=264.0.0&type=5 "Place the Archive component on a custom Lightning record page so users see archived child records, such as Cases, on a parent record, such as an Asset.").

## Archive Component Access and Download Control

Standard users can't access archived data through the Archive component and can encounter a `system.security.NoAccessException` error.

Optionally, to turn on component access, assign the Archive View Archived Records user permission.

1. In Setup, locate Permission Sets.
2. Select **Archive View Archived Records**.
3. To assign the user permission to relevant users, click **Manage Assignments**.
4. Click **Add Assignments**.
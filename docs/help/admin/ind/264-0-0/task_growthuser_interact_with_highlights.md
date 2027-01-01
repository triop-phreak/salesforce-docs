---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 279a186ef690ab7f0e37342766e3be35ffeb91e906f882f0bea6fd08ef959e4a
title: Interact With Web Page Highlights By Using the Einstein Relationship Insights Browser Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_growthuser_interact_with_highlights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_growthuser_interact_with_highlights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b690b631f6eb55ebba3e3d8e67d81e9620c4904f1773e5d44bc2fd802b2288a2
description: Einstein detects people and companies on web pages and highlights them so you can easily identify and interact with them.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Interact With Web Page Highlights By Using the Einstein Relationship Insights Browser Extension

Einstein detects people and companies on web pages and highlights them so you can easily identify and interact with them.

People and companies with existing Salesforce records are highlighted in blue and people and companies without existing Salesforce records are highlighted in red. You can interact with the highlights on the page to create records or preview existing records in Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/images/icon_note.png)

Note You’re automatically redirected to the Einstein Relationship Insights component when you interact with highlights in the browser. If your admin has not set the Einstein Relationship Insights component as the default tab, you must open the tab manually.

![Highlighted person and company records on a web page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/einstein_relationship_insights/images/eri_admin_browserext.png)

1. Navigate to a web page that you want to explore.
    - To invite from the extension menu, open the extension menu, and click **Explore the page**.
    - To invite from the sidebar, click ![Browser sidebar icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/einstein_relationship_insights/images/eri_browser_sidebar_icon.png), and then click **Explore**.
2. On your browser’s address bar, click the browser extension icon, and turn on Highlights.
3. To create a record from a highlight:
    1. Hover over a red highlight and click ![Add icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/einstein_relationship_insights/images/eri_add_icon.png).
        
        ![Add icon for blue highlighted text](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/einstein_relationship_insights/images/eri_admin_add.png)
    2. If applicable, select the type of record you want to create, and click **Next**.
    3. In the record form, enter the required details, and save the record.
4. To view existing records for a highlight, hover over a blue highlight and click ![Open icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/einstein_relationship_insights/images/eri_open_icon.png).
    1. For records with multiple matches, in the Verify Matching Record window, you can confirm the matching record.
        
        ![Preview icon for red highlighted text](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/einstein_relationship_insights/images/eri_admin_preview.png)
    2. If you find a correct matching record, select it, and click **Confirm**.
    3. If no records are correct and you want to create a record, click **New**.
5. To create a record for a person or company that Einstein doesn’t recognize, select the object name with your cursor. From the hover options, select **Create organization record** or **Create person record** based on whether the selected object is a company or person.
    
    ![Add new account or contact record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/einstein_relationship_insights/images/eri_admin_browser_new_record.png)
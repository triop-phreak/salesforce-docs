---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faff8cb6f7744c71475312acef17dde00f5bf2b32fa66d2cbb22c12032d899d0
title: Enable and Configure Einstein Relationship Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_admin_enable_eri.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_admin_enable_eri.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47c57e77e8cef4ffc7dd6410f93ddff7c3366b4085812aeedf60172e9241ceb5
description: Enable Einstein Relationship Insights to configure the person record and company record objects. Use the record of interest to see recommended relationships. Enable content sources so that your users can explore relationships. For example, connect with Twitter as a content source and enable your users to search for content on Twitter and view recommended relationships based on the attachments.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable and Configure Einstein Relationship Insights

Enable Einstein Relationship Insights to configure the person record and company record objects. Use the record of interest to see recommended relationships. Enable content sources so that your users can explore relationships. For example, connect with Twitter as a content source and enable your users to search for content on Twitter and view recommended relationships based on the attachments.

Before using custom objects for the Person Record Object or Company Record Object field, ensure that the objects have search enabled within Salesforce.

1. From Setup, in the Quick Find box, enter Einstein, and then select **Einstein Relationship Intelligence**.
2. Turn on Einstein Relationship Insights.
3. Select a person record object.
    
    Most customers select the contact object.
4. Select the values for Display Field 1, Display Field 2, and Display Field 3.
    
    The display fields let your user select the correct matching record. Multiple matching records exist for a contact or person object.
5. To add more person records, click **Add Person Record Object**.
    
    You can add up to five person record objects. You can also select the record type and the display fields.
6. Select a company record object and the display fields.
    
    You can add up to five company record objects. Most users select the account object.
7. To add more company records, click **Add Company Record Object**.
    
    You can also select their display fields.
8. Save your changes.
9. Under Content Sources, move the content sources that you want to enable for your users to the selected list, and then save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-einstein_relationship_insights-264-0-0-production-enus/13d5f9c9-68e2-4d78-a15f-e611d7cfba36/images/icon_note.png)
    
    Note When you disconnect Slack as a content source, request the Salesforce support team to delete the workspace content. To reconnect with Slack, add Slack as a content source and notify your users to connect with the Slack workspace.
10. Ensure that you provide your users with access to Einstein Relationship Insights Canvas App.

#### See Also

- [Manage Custom Objects](https://help.salesforce.com/articleView?id=platform.dev_objectedit.htm&type=5&language=en_US)
- [Manage Access to the Einstein Relationship Insights App](https://help.salesforce.com/s/articleView?id=ind.task_admin_configure_connected_apps.htm&release=264.0.0&type=5 "Enable access to the connected app for your users to access Einstein Relationship Insights.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70232401d4d898ab5fb2eda6802b985b96f96454e333f527ae6eef3166bcde43
title: Assign the Permission Set License and Permission Set to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_setup_assign_permsets.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_setup_assign_permsets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e7ea9f6bdc08c984f0a280b2c6c23fd84b26e5458b43b9a775f51a7dace9a7a
description: To enable a user to access Data Pipelines features, grant them the Use Data Pipelines Add On User Settings permission set license and the Data Pipelines Add On permission set.
products:
  - Cross Cloud
release: "264"
---
# Assign the Permission Set License and Permission Set to Users

To enable a user to access Data Pipelines features, grant them the Use Data Pipelines Add On User Settings permission set license and the Data Pipelines Add On permission set.

1. From Setup, in the Quick Find box, enter Users, then select **Users**.
    
    ![The Users screen shows users defined in your Salesforce org.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_setup_users.png)
2. Click the user’s name.
3. Hover over Permission Set License Assignments, and click **Edit Assignments**.
    
    ![The Permission Set License Assignments tab shows all no licenses assigned to the user.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_setup_edit_permsetlicenses.png)
4. To enable the permission set license, select **Data Pipelines Add On User Settings**, and then save.
    
    ![Data Pipelines Add On User Settings appears as one of the permission set licenses on the page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_setup_edit_select_permsetlicense.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)
    
    Note The user must have one of these Salesforce user licenses to assign them the Data Pipelines Add On User Settings permission set license.
    
    - Lightning Platform (app subscription)
    - Lightning Platform (one app)
    - Full CRM
    - Salesforce Platform
    - Salesforce Platform One
5. Hover over Permission Set Assignments, and click **Edit Assignments**.
    
    ![The Permission Set Assignments tab shows all no permission sets assigned to the user.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_setup_edit_permsets.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_tip.png)
    
    Tip For efficiency, you can assign a permission set to groups of users.
6. To assign all user permissions available in the Data Pipelines Add On User Settings permission set license, select the Data Pipelines Add On User option. Then click the Add button and save the changes.
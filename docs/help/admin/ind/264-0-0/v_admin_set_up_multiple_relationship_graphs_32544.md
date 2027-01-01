---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0aec9f2345397c6b894cbd5f7d53569e2eb6421d59af929aa1c601eca0352c4f
title: Set Up Multiple Relationship Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_set_up_multiple_relationship_graphs_32544.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_set_up_multiple_relationship_graphs_32544.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acc4d6fb9579574e970aef687ff84f07029bb5f7c8d9376d1b7a81cc78eaf9a7
description: Administrators can set up multiple types of relationship graphs. Users can toggle between relationship graphs.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up Multiple Relationship Graphs

Administrators can set up multiple types of relationship graphs. Users can toggle between relationship graphs.

To set up multiple relationship graphs:

1. Create the custom setting to enable relationship graph categories.
    
    - From Setup, in the **Quick Find** box, enter Custom Settings.
    - Click **Custom Settings**.
    - Next to Relationship Graph Details, click **Manage**.
    - Click **New**.
    - On the relationship Graph Details Edit page, enter the following information:
        
        - **Name** is EnableRelationshipGraphCategory.
        - Select **Enable**.
    - Click **Save**.
2. Define the categories.
    
    - From Setup, in the **Quick Find** box, enter Objects.
    - Click **Objects**.
    - Click **Vlocity Party Relationship Type**.
    - In the **Custom Fields & Relationships** related list, click **Relationship Category**.
    - In the **Values** related list, click **New**.
    - On the Relationship Category page, enter the relationship graph category name to add to the picklist.
    - Click **Save**.
3. Add the Relationship Category field to the Vlocity Party Relationship Types.
    
    - Go to the Vlocity Party Relationship Types tab.
    - On the Vlocity Party Relationship Types tab, from the **View** picklist, select **All**.
    - Click **Go**.
    - Click the **Force.com Quick Access** menu and choose **Edit Columns**.
        
        ![force.com quick access menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_forcedotcommenu.jpg)
    - From the **Available Fields** list, select **Relationship Category** and move it to the **Selected Fields** list.
        
        ![Relationship Category is a Selected Field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_vlocitypartyrelationshiptypes_editview.jpg)
    - Click **Save**.
4. Add each Vlocity party relationship to one or more of the categories. For each party relationship type, select one or more categories in the Relationship Category.
    
    - In the first Vlocity Party Relationship row, double-click the **Relationship Category** field.
        
        The **Edit Relationship Category** dialog box opens.
    - From the **Available** list, select the relationship category to add to the party relationship and move it to the **Chosen** list.
    - Click **Save**.
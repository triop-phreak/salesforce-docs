---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bec5013ce61bb704a80d64f15d51413ff31aa6bfd8c11fedbd49db0c4ff506e7
title: Create a New Party Relationship Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_create_a_new_party_relationship_type_32427.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_create_a_new_party_relationship_type_32427.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3111319f268bcbf7cf414f8d05ce71d967d4f4c999e47ec1ed3ae102bcbd23a
description: "To create a new party relationship type:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a New Party Relationship Type

To create a new party relationship type:

1. Go to the Vlocity Party Relationship Types tab.
2. Click **New**.
3. Enter the following information:
    
    - **Source Role** describes the primary relationship role, for example, **CEO**.
    - **Target Role** describes the secondary role in the relationship, for example, **Company**.
        
        These labels appear on the lines between people and companies in the graph.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
        
        Note
        
        When creating relationships with households, you must name either the Source Role or Target Role household.
    
    - **Label String** describes the relationship between the source to the target, using the format {SOURCE} is the SourceRole of {TARGET}.
        
        This sentence appears when you hover over a line in the graph. You can write the sentence in any way you wish, but you must specify **{SOURCE}** and **{TARGET}** in the sentence.
    - From the **Source Party Type** list, select the appropriate object.
    - From the **Target Party Type** list, select the appropriate object.
        
        When building a graph, you see only the roles that are available for that object.
    - The **Color** field specifies the background color for the node in the relationship graph. Specify the color using a hexadecimal color code, preceded by #.
4. Click **Save**, or, to create another relationship, click **Save & New**.

- **[Sample Hexadecimal Values for Background Color](https://help.salesforce.com/s/articleView?id=ind.v_admin_sample_hexadecimal_values_for_background_color_32480.htm&release=264.0.0&type=5)**  
    Hex values for common colors are listed.
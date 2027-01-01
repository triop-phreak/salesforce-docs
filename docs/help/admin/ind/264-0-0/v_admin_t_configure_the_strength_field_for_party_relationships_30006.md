---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59b7cacd30dca158950c6c0e212ad288e620a1685fa3cb5a687add3a37a04cb4
title: Configure the Strength Field for Party Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_configure_the_strength_field_for_party_relationships_30006.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_configure_the_strength_field_for_party_relationships_30006.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 384ccc7981d5704f05ae078d5c291ef59ea7f0ad0de350adad55f1dc61c0ac03
description: The Strength__c field of PartyRelationship__c objects is important for radial graphs and Sankey diagrams. However, by default it's hidden on the Party Relationships tab and configured as a two-digit integer. You can display and reconfigure the Strength__c field.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure the Strength Field for Party Relationships

The Strength\_\_c field of PartyRelationship\_\_c objects is important for radial graphs and Sankey diagrams. However, by default it's hidden on the Party Relationships tab and configured as a two-digit integer. You can display and reconfigure the Strength\_\_c field.

1. Open the PartyRelationship\_\_c object in Setup:
    
    - If you're using Salesforce Classic, click **Switch to Lightning Experience**.
    - Click the gear icon and select **Setup** from the menu.
    - Go to the **Object Manager** tab.
    - In the Quick Find box, type party, then click **Party Relationship**.
        
        The Party Relationship object page opens.
2. To display the Strength\_\_c field for editing on the record page, edit the Page Layout:
    
    - From the Party Relationship object page, click **Page Layouts**, then click **Party Relationship Layout**.
    - In the list at the top left, make sure **Fields** is selected.
    - Drag the **Strength** field from the list of fields at the top to the Information section under **Party Relationship Detail**.
    - Click **Save**.
3. To display the Strength\_\_c field in the list of records, edit the Search Layout:
    
    - From the Party Relationship object page, click **Search Layouts**.
    - Click the down arrow in the Search Results row and select **Edit**.
    - Click the **Strength** field, then click **Add** to move it from the **Available Fields** list to the **Selected Fields** list.
    - Click **Save**.
4. By default, the Strength\_\_c field is a two-digit integer. For radial graphs, which support values from 1 to 5 only, this is sufficient. However, this is often inadequate for Sankey diagrams. You can change the number of digits (decimal places are rounded off). To reconfigure the Strength\_\_c field:
    
    - From the Party Relationship object page, click **Fields & Relationships**.
    - Scroll down the page if necessary, and click **Strength**.
    - On the Strength field page, click **Edit**.
    - Change the value of the **Length** setting as needed.
    - Click **Save**.
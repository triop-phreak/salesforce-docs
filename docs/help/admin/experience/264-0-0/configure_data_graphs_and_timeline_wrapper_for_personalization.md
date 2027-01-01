---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fda1065cce5841c2b098b41b4d9e3dfefb0c83a315e718e451c792e8174b9a0d
title: Configure Data Graphs and Timeline Wrapper for Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/configure_data_graphs_and_timeline_wrapper_for_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.configure_data_graphs_and_timeline_wrapper_for_personalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5915fe21750468e55e48daac1be38c2f2c4ced2318f71d91dacbb949d47683f2
description: Organize ingested events into Data Graphs and activate the Timeline Wrapper to surface chronological customer activity on your site.
products:
  - Experiences
release: "264"
---
# Configure Data Graphs and Timeline Wrapper for Personalization

Organize ingested events into Data Graphs and activate the Timeline Wrapper to surface chronological customer activity on your site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">Aura</a> Experience Cloud Sites</td></tr></tbody></table>

To show a chronological list of customer interactions, group your Data Model Objects (DMOs) into a Data Graph. This graph enables the Timeline Wrapper to retrieve related web engagement and search events stored in Data Cloud.

1. [Create a Data Graph](https://www.google.com/search?q=https://help.salesforce.com/s/articleView%3Fid%3Dsf.c360_a_create_data_graph.htm) in the Data Cloud app using Party Identification as the Primary DMO.
    
    ![New data grapgh](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/newdatagraph.png)
2. Under Party Identification, add **Individual** to the graph, and then select **WebSite Engagement** and **Web Search Engagement** as related objects.
    
    ![Web search engangement (individual)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/websearch1.png) ![Parity Identifiaction](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/webserachengment2.png)
3. Save and select **Activate**.
4. From Setup, in the Quick Find box, enter Timeline Settings, select **Timeline Settings**, and turn on Data Cloud Events.
5. [Set Up a Timeline in Salesforce](https://www.google.com/search?q=https://help.salesforce.com/s/articleView%3Fid%3Dsf.timeline_setup.htm) using User as the Timeline Object Name.![New Timeline](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/timeline3.png)
6. Under Timeline Related Objects, [Set Up a Timeline to Show Engagement Events from Data Cloud Data Graph](https://help.salesforce.com/s/articleView?id=ind.timeline_show_data_graph_events.htm&type=5&language=en_US).
7. Map the Identification Number as the Data Model Object Field.
8. From Setup, in the Quick Find box, enter Digital Experiences, select **All Sites**, and select **Builder** next to your site.
9. In Experience Builder, [Add Timeline to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.timeline_experience_cloud.htm&type=5&language=en_US) by dragging the **Timeline Wrapper** component onto your page.![Drag Timeline wrapper](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/timelinewrapper4.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note The Timeline Wrapper is available only in Aura sites.
10. In the property editor, select the new timeline from the Timeline Name dropdown list and **Publish** the site.

#### See Also

- [Set Up a Timeline in Salesforce](https://help.salesforce.com/s/articleView?id=ind.timeline_client_information.htm&language=en_US)
- [Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graphs.htm&language=en_US)
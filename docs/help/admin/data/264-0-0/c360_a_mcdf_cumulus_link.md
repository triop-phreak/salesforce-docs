---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd0470b6a88756ec5997f9a2419d25fb2c1945bb7b02bd937319986720185db2
title: Cumulus Links Core Activations to the Marketing Cloud Engagement Contact Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_mcdf_cumulus_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_mcdf_cumulus_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93ccb81906526f74acc11625ef55f55b9a6a2a8127a911524983452aa943f8e7
description: Cumulus follows these steps to link core activations to the Marketing Cloud Engagement Contact Model.
products:
  - Data 360
release: "264"
---
# Cumulus Links Core Activations to the Marketing Cloud Engagement Contact Model

Cumulus follows these steps to link core activations to the Marketing Cloud Engagement Contact Model.

Activate the Data 360 audiences to Engagement. It can take up to an hour before creating the data extension in Engagement and longer to populate it with all audience data.

In the Engagement Contact Builder app, the data specialist [creates attribute groups](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_create_an_attribute_group.htm&type=5&language=en_US) to represent each Data 360 activation grouping identified in their research with the Marketers.

1. In Marketing Cloud Engagement, hover over the Audience Builder icon, and click **Contact Builder**.
2. Click **Create Attribute Group**.
3. For Name, enter Policy Information.
4. Click **Save**.
5. Click **Link Data Extensions**.
6. **Select Shared Items > Shared Data Extensions >**Data 360 and select the Individual Policy Information data extension that you created.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Segments are created as a shared data extension with this naming format: {first 52 characters of segment name}\_{16 characters of activation\_name}\_{32 characters of Alphanumeric Random number.
7. Associate the Individual Policy Information data extension.
    
    1. Make sure that data deletion is turned off for commonly shared data extension.
    2. Relate the data extension with a 1:1 relationship for ContactKey↔Individual ID.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note For both performance and functional reasons, we don’t recommend activating [Related Attributes](https://help.salesforce.com/s/articleView?id=data.c360_a_related_attributes.htm&release=264.0.0&type=5 "Personalize Marketing Cloud Engagement communications using direct and related attributes from Data 360. Control the volume and variety of data that can be used in marketing segments.") as attributes in a commonly shared data foundation for journey decisions, waits, or exits. Instead, we recommend converting the related attribute into a Calculated Insight.
8. Read the informational notice and click **Done**.
    1. Wait for the system to process, and review the result.
9. To connect the Unified Individual Policy Information data extension to the Individual Policy Information data extension, click the chain icon.
10. Relate the data extensions with a 1:1 relationship for Individual ID↔Individual ID.
    
    ![contact builder screen showing data extension relationship](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/chaining_screen.png)
11. Click **Done**.
12. Create an attribute group and repeat these steps for the Individual Credit Information activation in the Credit Information Attribute Group.
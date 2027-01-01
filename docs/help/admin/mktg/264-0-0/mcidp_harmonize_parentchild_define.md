---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 892f86edcd23daf451e12e2662f1aa8a12fd09aa0ef11c0376e15aff6e8c697f
title: MDP Define a Parent Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_harmonize_parentchild_define.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_parentchild_define.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8615bf0ab4ca9208cdcb237495c6aea16b055dc226d049f9877eb7efd401f0d2
description: Define a parent data stream to determine a connection between two data streams using a shared entity.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Define a Parent Data Stream

Define a parent data stream to determine a connection between two data streams using a shared entity.

1. On the **Import** tab, click **Data Streams list**.
2. Select the data stream you’re assigning as a parent data stream and click **Edit**.
3. Scroll down to **Parent Child**.
4. From the **Parent Data Stream** dropdown list, select the data stream to set as the parent data stream.
5. To view the streams in the parent-child data pool, click **View All**.
6. In the **Data Updates Permissions** section, determine how your data stream feeds the parent-child dimensional pool with these options:
    
    ![Data updates permissions attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/dato_harmonize_parentchild_atts.png)
    
    **Update Attributes** (1) - Updates existing mapped attributes in the parent-child data pool every time the data stream is ingested.
    
    **Inherit Attributes and Hierarchy** (2) - Prevents existing attributes and hierarchies from being updated.
    
    **Update Attributes and Hierarchy** (3) - Updates existing mapped attributes and the media buy, campaign, or site hierarchy in the parent-child data pool at every data ingestion.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
    
    Note Selecting this option enables the **Override Media Buy Hierarchy** option in the **More Options** section and can’t be disabled.
7. Save your changes.
8. To apply the changes, the child data stream must be reprocessed. Recreating your data can have major effects on the data. For more information see [Re-Process, Re-Run and Re-Create](https://help.salesforce.com/s/articleView?id=mktg.dato_data_manage_changes_re.htm&type=5&language=en_US).
9. Select how to reprocess the data, and then click **Recreate**.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab9b869611872405866c5180ab6b576241f77bc3f314e814313821d611e1f476
title: Create the skillList
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_create_skilllist.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_create_skilllist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 040b9a7ced528ed14cad420332456b9435ea37bedcf963d8ebcc005bc45c328d
description: To route work to service reps with the right skills, identify the required skills and store them in a record collection variable.
products:
  - Service Cloud
release: "264"
---
# Create the skillList

To route work to service reps with the right skills, identify the required skills and store them in a record collection variable.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note You can’t use skill-based routing for voice calls.

1. In the Flow Builder Toolbox, click **Manager** and then click **New Resource**.
2. For **Resource Type**, select **Variable**.
3. For **API Name**, enter skillList.
4. For **Data Type**, select **Record**.
5. Select **Allow multiple values (collection)**.
6. For **Object**, select **Skill Requirement**.
7. Click **Done**.
    
    ![New variable resource named skillList](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_create_skillList.png)
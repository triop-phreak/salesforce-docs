---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1c8c9657562c3f6904e45b1913660c7b225f5055159c32d1f774a20761fca1a
title: Register Component with Distributed Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_register_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_register_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e263974b6bf587e9f9dad04128b6a1a8c304de9ab5439e083776941141ca437
description: After building the external integration component for the new interaction tab, register your component with Distributed Marketing. This registration allows Distributed Marketing to render your custom interaction within the personalization modal. Insert a mcdm_15__JourneyApprovalsPlugin__c record for the external integration component.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Register Component with Distributed Marketing

After building the external integration component for the new interaction tab, register your component with Distributed Marketing. This registration allows Distributed Marketing to render your custom interaction within the personalization modal. Insert a mcdm\_15\_\_JourneyApprovalsPlugin\_\_c record for the external integration component.

1. In Salesforce, navigate to **Developer Console**.
2. Click **Debug**.
3. Click **Open Execute Anonymous Window**.
4. Enter this code in the window, updating c:example with the name of your component.
    
    ```
    mcdm_15__JourneyApprovalsPlugin__c mapping = new 
    mcdm_15__JourneyApprovalsPlugin__c(mcdm_15__Component_Name__c='c:example');
    insert mapping;
    ```
5. Execute the code.
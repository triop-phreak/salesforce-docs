---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79ffe738d499d20b23529a1685c22f06365cdb5ede6b9fbcf40a50124d2f5472
title: Remove a Custom Personalization Interaction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_remove_personalization_interaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_remove_personalization_interaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f6f5b1715111e985f0a2d45b3c18d696686ada5b3a42e6d6b5e442e61676c9f
description: To remove your custom interaction from the personalization modal in Distributed Marketing, delete the registered external integration component.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Remove a Custom Personalization Interaction

To remove your custom interaction from the personalization modal in Distributed Marketing, delete the registered external integration component.

1. In Salesforce, navigate to **Developer Console**.
2. Click **Debug**.
3. Click **Open Execute Anonymous Window**.
4. Enter this code in the window.
    
    ```
    
    mcdm_15__JourneyApprovalsPlugin__c[] results = [SELECT mcdm_15__Component_Name__c FROM mcdm_15__JourneyApprovalsPlugin__c WHERE mcdm_15__Component_Name__c = 'c:example'];
    delete results;
    ```
5. Execute the code.
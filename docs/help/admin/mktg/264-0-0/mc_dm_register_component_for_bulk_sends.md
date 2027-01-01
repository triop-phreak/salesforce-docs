---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64fec715b08b9d984425ebf15f1305c2980b1f45cadad8f0ae9c17865ccf6e78
title: Register Component with Distributed Marketing for Bulk Sends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_register_component_for_bulk_sends.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_register_component_for_bulk_sends.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07b0565d40bbf47f283233113df048e0d3d7f4902a30b63a97b627dfe13cbc08
description: To see your component on the personalization window, register your Custom Integration Component with Distributed Marketing after building it.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Register Component with Distributed Marketing for Bulk Sends

To see your component on the personalization window, register your Custom Integration Component with Distributed Marketing after building it.

1. In Salesforce, navigate to **Developer Console**.
2. Click **Debug**.
3. Click **Open Execute Anonymous Window**.
4. Enter this code in the window, updating c:BulkPluginOne with the name of your component and updating c:BulkSendPluginImp with the name of your Apex class. To designate this plugin as available for Bulk Send and Auto Send workflows, ensure that mcdm\_15\_\_IsBulkSendPlugin\_\_c is set to true.
    
    ```
    SObject mapping = new mcdm_15__JourneyApprovalsPlugin__c(
        mcdm_15__Component_Name__c='c:BulkPluginOne',
        mcdm_15__ApexClassName__c = 'BulkSendPluginImplOne',
        mcdm_15__IsBulkSendPlugin__c = true);
    
    insert mapping;
    ```
5. Execute the code.
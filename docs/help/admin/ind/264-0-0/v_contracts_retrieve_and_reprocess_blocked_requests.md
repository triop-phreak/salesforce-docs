---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f46bb1e8de5042324c8c3c946059b2a62c26407750ad5d1d6bf0b81c5ff00f8d
title: Retrieve and Reprocess Blocked Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_retrieve_and_reprocess_blocked_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_retrieve_and_reprocess_blocked_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94e8e22e07f50a05be7531a900528419e251ddadc73dfe7a57fc5b82253aab11
description: After creating an Apex class, run the code for retrieving blocked requests in the Developer Console. Ensure that the start time and end time are defined in the sample code to retrieve blocked requests.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Retrieve and Reprocess Blocked Requests

After creating an Apex class, run the code for retrieving blocked requests in the Developer Console. Ensure that the start time and end time are defined in the sample code to retrieve blocked requests.

1. Click the quick access menu ![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/setupicon.png) and select **Developer Console**.
2. From the Debug menu, select **Open Execute Anonymous Window**.
3. In the Enter Apex Code dialog, enter this sample statement:
    
    ```java
    DocGenRetryBlockedBatch dgrb = new DocGenRetryBlockedBatch(
    DateTime.newInstance(2022,10,17), DateTime.now());
    Database.executeBatch(dgrb);
    ```
4. Select the statement you pasted.
5. Click **Execute Highlighted**.
6. Close the Developer Console.
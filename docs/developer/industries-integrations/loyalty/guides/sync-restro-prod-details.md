---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b05f2dc3ce5e262abd1206373a5bbc36747bd79a052041ed31f12746777d3fd4
title: Sync Restaurant Product Details With Loyalty Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/loyalty/guides/sync-restro-prod-details.md
canonical_url: https://developer.salesforce.com/docs/industries/loyalty/guide/sync-restro-prod-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7a476087ad1c94d374259ae598fe24365e009c7870ce112980c126e4d825fbd
products:
  - Loyalty Management
---
# Sync Restaurant Product Details With Loyalty Management

After you map the restaurant’s product details with Loyalty Management, it’s important to ensure that the details are synced at regular intervals. Sync your restaurant’s menu details with Loyalty Management either in real time by using REST APIs or at specific intervals through File Transfer Protocol (FTP) to ensure that members get the latest product details when they use the Point of Sale (POS) system at restaurants.

1. Choose how you want to sync product details.
   - To sync through REST APIs, use the Scheduler mule component and implement a scheduler in the flow source. You can trigger a flow at specified intervals based on a fixed frequency or an interval based on the cron expression. See [Scheduler Endpoint (Trigger)](https://docs.mulesoft.com/mule-runtime/latest/scheduler-concept).
   - To sync through FTP, use the On New or Updated file connector as the source in the Mule flow. This connector triggers the integration flow when product details are added to a new or an existing file. See [Trigger a Flow for a Newly Created or Updated File](https://docs.mulesoft.com/file-connector/latest/file-on-new-file).
     **tip:** To maintain new and existing files seamlessly, create these folders to store your files for FTP. - Input: Contains the ready to be processed files. - Processed: Contains the successfully processed files. - Error: Contains the files that can’t be processed.
2. Retrieve the last updated timestamp from the object store in MuleSoft. This value is null if you’re retrieving the values for the first time.
3. Call the API to retrieve products based on the retrieved timestamp from the object store.
4. Map the retrieved product details to the desired format for Salesforce by using predefined mappings.
5. Use the Salesforce Composite API to sync the data to respective objects.
6. After the sync is successful, update the value of the last updated timestamp in the object store. If the sync fails, move the failed records to `{namespace}_LoyaltyOrderPlacementError_c` object.

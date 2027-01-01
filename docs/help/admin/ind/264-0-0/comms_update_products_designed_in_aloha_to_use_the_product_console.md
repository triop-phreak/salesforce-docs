---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29a60920322483551a649e6d16aa697210cfdeba76c55e91f4b68d7d39a42434
title: Update Products Designed in Aloha to Use the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_update_products_designed_in_aloha_to_use_the_product_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_update_products_designed_in_aloha_to_use_the_product_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34ba15827b700b2d61d7111e0240255554de730398b241f7c01e7b8e27464e99
description: The IsConfigurable__c flag was used differently in the Aloha interface than it is used in Product Console. To update the flag to manage products in the Vlocity Product Console, you must run the UpdateAttributeConfigurableBatchJob. The input includes a date/time. All attribute assignments created before that date are updated.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Update Products Designed in Aloha to Use the Product Console

The IsConfigurable\_\_c flag was used differently in the Aloha interface than it is used in Product Console. To update the flag to manage products in the Vlocity Product Console, you must run the UpdateAttributeConfigurableBatchJob. The input includes a date/time. All attribute assignments created before that date are updated.

The UpdateAttributeConfigurableBatchJob changes the flag according to the following logic:

If IsReadOnly\_\_c is False and IsConfigurable\_\_c is False, then set IsConfigurable\_\_c to True (Otherwise don't change IsConfigurable\_\_c)

The UpdateAttributeConfigurableBatchJob updates the IsConfigurable\_\_c flag for products with attributes created in Aloha.

To run the UpdateAttributeConfigurableBatchJob:

1. From the **User** menu, choose **Developer Console**.
    
    The **Force.com Developer Console** window opens.
2. From the **Debug** menu, choose **Open Execute Anonymous Window**.
    
    The **Enter Apex Code** dialog box opens.
3. Delete any code that appears in the **Enter Apex Code** dialog box.
4. Paste the following statement into the **Enter Apex Code** dialog box, replacing the date and time with the appropriate date and time for your data and replacing **vlocity\_cmt** with your org namespace:
    
    ```
    Datetime createdBeforeDate = Datetime.newInstanceGmt(2016, 1, 1, 0, 0, 0); 
    //example, change to reflect your date
    vlocity_cmt.UpdateAttributeConfigurableBatchJob epcBatch = new vlocity_cmt.UpdateAttributeConfigurableBatchJob(createdBeforeDate);
    Database.executeBatch(epcBatch);
    ```
5. Click **Execute** .
6. Close Developer Console.
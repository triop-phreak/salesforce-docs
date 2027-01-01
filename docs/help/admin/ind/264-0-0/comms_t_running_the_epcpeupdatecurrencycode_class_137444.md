---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66b3d4b4d1003a5279a0cd629e4f378e6a384f08a747db076c208d86e82c9c52
title: Run the EPCPEUpdateCurrencyCode Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_running_the_epcpeupdatecurrencycode_class_137444.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_running_the_epcpeupdatecurrencycode_class_137444.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95b6a347cab3d63680d6099a12d6d53b0a18a2917ccd31d4327440fc91cec0fa
description: Loyalty pricing is a new feature in ​Salesforce Industries Communications, Media, and Energy Winter '18. Two additional fields are included in price lists, Currency Code and Loyalty Code. If you do not set a currency code for each price list, standalone pricing elements will not have a currency code. This makes the pricing elements invalid. Products associated with invalid pricing elements are not displayed in the cart. For more information about setting the currency and loyalty codes,
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Run the EPCPEUpdateCurrencyCode Class

Loyalty pricing is a new feature in ​Salesforce Industries Communications, Media, and Energy Winter '18. Two additional fields are included in price lists, **Currency Code** and **Loyalty Code**. If you do not set a currency code for each price list, standalone pricing elements will not have a currency code. This makes the pricing elements invalid. Products associated with invalid pricing elements are not displayed in the cart. For more information about setting the currency and loyalty codes,

After you set the pricing and loyalty codes ( see [Setting Currency and Loyalty Codes](https://help.salesforce.com/s/articleView?id=ind.comms_setting_currency_and_loyalty_codes.htm&language=en_US)), running the EPCPEUpdateCurrencyCode class sets the currency code for each standalone pricing element in the system.

You must perform these steps even if you are not using loyalty pricing.

1. Download the EPCPEUpdateCurrencyCode.cls file.
2. From Setup, in the **Quick Find** box, enter Apex.
3. Click **Apex Classes**.
4. Click **New**.
5. Open the EPCPEUpdateCurrencyCode.cls file.
6. Copy the contents of the EPCPEUpdateCurrencyCode.cls file.
7. In the **Apex Class Edit** page, paste the contents of the EPCPEUpdateCurrencyCode.cls file.
8. Click **Save**.
9. From the **User** menu, choose **Developer Console**.
    
    The **Force.com Developer Console** window opens.
10. From the **Debug** menu, choose **Open Execute Anonymous Window**.
    
    The **Enter Apex Code** dialog box opens.
11. Paste the following statement into the **Enter Apex Code** dialog box:
    
    ```
    Database.executeBatch(new EPCPEUpdateCurrencyCode());
    ```
12. Select the statement.
13. Click **Execute Highlighted**.
14. Close Developer Console.
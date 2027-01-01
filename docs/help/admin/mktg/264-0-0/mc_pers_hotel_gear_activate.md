---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23690403ae6510259f7d7c858959c709834b19f6dc44cad99b88be292d5c44ae
title: Activate the Hotel Gear
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_hotel_gear_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_hotel_gear_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6a026acf011047ec9d33062e0330db1742e05d389f1a76672ec38c6e4c5982a
description: Activate the Hotel Gear to bring in data from your hotel booking systems. The Hotel Gear is dataset-specific, so you must activate it for each dataset that has campaigns or promotions that you want to target with booking system data. You send booking system data by the Booking ETL data feed.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Activate the Hotel Gear

Activate the Hotel Gear to bring in data from your hotel booking systems. The Hotel Gear is dataset-specific, so you must activate it for each dataset that has campaigns or promotions that you want to target with booking system data. You send booking system data by the Booking ETL data feed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83296e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83296e38 ">To activate the Hotel Gear:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83296e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. Select the dataset.
2. From the main navigation, select **Gears** | **Gears**.
3. From the list of gears, select **Hotel**.
4. From the dropdown in the right pane, select **Enabled**.
5. To complete configuration, click **Configure**.
6. Enter each **Booking Status** you plan to send through the Booking ETL data feed and press **Enter**.
    
     
    | Tip | Description |
    | --- | --- |
    | Booking Status Match | Each booking status must match a booking status in the ETL file you send. |
    | Case Insensitive | The booking statuses aren’t case-sensitive. For example, if you enter the booking status of “booked”, the status can be “Booked” in the ETL file. |
    | Segments and Campaign Targeting Rules | After you complete Hotel Gear configuration, the booking statuses you enter are available for Hotel segments and Hotel campaign targeting rules. |
7. To sort booking and booking add-on ETL files by bookingID, select **Hotel Booking ETLSort Before Grouping**. If you don’t select this option, you must sort the ETL files by bookingID before you send it to Personalization.
8. Save your work.
9. Proceed to the next steps, which include:
    
     
    | Option | Description |
    | --- | --- |
    | **Feeds Dashboard** | Use the Booking ETL data feed or the Booking Add-On ETL data feed to send data to Personalization. |
    | **Segments and Campaign Targeting Rules** | Build segments and add campaign targeting rules using Hotel Gear Rules. |
    | **Catalog** | Use the Booking ETL data feed to add properties and transaction types. Then use the Booking Add-On ETL data feed to create associations between transaction types, such as rooms or room service, and properties. If your product catalog isn’t configured, activate the Hotel Gear. Personalization creates a product catalog and associates it with the property catalog. |

#### See Also

- [Hotel Rules](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_hotel_gear_hotel_rule.htm&release=264.0.0&type=5 "Use hotel rules for web and server-side campaign targeting, or for segmenting customers. You can group or target customers based on traveler details. For example, hotel rules can consider travel party size, booking status, scheduled check-in or check-out time, number of nights’ stay over a time range, or add-ons purchased.")
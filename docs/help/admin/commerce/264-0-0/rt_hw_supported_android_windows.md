---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a679a2f0fee14f2528b09011b5b85911f18bb0be0c5fdec9f2453c946c464a5d
title: Supported Hardware for Point of Sale on Android and Windows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_hw_supported_android_windows.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_hw_supported_android_windows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41480c2f949370e6cef6186b8ce8901eb2791dd18558fe1e1feb2712aeaa77dc
description: Point of Sale on Android and Windows requires a minimum operating system version. It also supports peripherals for scanning, printing, payments, and cash management.
products:
  - Commerce
release: "264"
---
# Supported Hardware for Point of Sale on Android and Windows

Point of Sale on Android and Windows requires a minimum operating system version. It also supports peripherals for scanning, printing, payments, and cash management.

## Supported OS Versions

 
| Platform | Minimum OS Version |
| --- | --- |
| Android | Android 14 and later |
| Windows | Windows 11 and later |

## Supported Device Models

Point of Sale on Android runs on these devices.

  
| Device | Recommended Orientation | Screen Size |
| --- | --- | --- |
| Zebra TC53, EM45 (rugged mobiles) | Portrait | 6 in. and 6.7 in. |
| Non-rugged mobiles, such as Samsung and Google Pixel (most Android phones are supported) | Portrait | 6 in. and 6.7 in. |
| Zebra ET401 tablet | Landscape or portrait | 8 in. or 10 in. |
| HP Engage Go | Landscape | 10 in. |
| EloPOS Z10, Z20, Z30 (secondary screen not supported) | Landscape | 15.6 in. or 10 in. |

Point of Sale on Windows runs on these devices.

  
| Device | Recommended Orientation | Screen Size |
| --- | --- | --- |
| EloPOS Z10, Z30 (secondary screen not supported) | Landscape | 15.6 in. |
| Elo I-Series 3 (secondary screen not supported) | Landscape | 15.6 in. or 10 in. |
| HP Engage One Pro G2 | Landscape | 15.6 in. |
| HP Engage One G2 AiO | Landscape | 15.6 in. |
| HP Engage Go | Landscape or portrait | 10 in. and 13.5 in. |

## Supported Peripherals

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d127819e280">Peripheral</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d127819e283">Supported Models and Connectivity</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Peripheral" class="slds-cell-wrap" style="vertical-align:top;" headers="d127819e280 ">Scanner</td>

            <td data-label="Supported Models and Connectivity" class="slds-cell-wrap" style="vertical-align:top;" headers="d127819e283 ">
              <ul>
                <li>Native device camera (Android only)</li>

                <li>Zebra DS4308, DS9308, and DS9908, connected via Printer USB Mode</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Peripheral" class="slds-cell-wrap" style="vertical-align:top;" headers="d127819e280 ">Printer</td>

            <td data-label="Supported Models and Connectivity" class="slds-cell-wrap" style="vertical-align:top;" headers="d127819e283 ">Epson TM30 series printers, connected via IP</td>

          </tr>
          <tr class="">
            <td data-label="Peripheral" class="slds-cell-wrap" style="vertical-align:top;" headers="d127819e280 ">Payment Terminal</td>

            <td data-label="Supported Models and Connectivity" class="slds-cell-wrap" style="vertical-align:top;" headers="d127819e283 ">Adyen payment terminals</td>

          </tr>
          <tr class="">
            <td data-label="Peripheral" class="slds-cell-wrap" style="vertical-align:top;" headers="d127819e280 ">Cash Drawer</td>

            <td data-label="Supported Models and Connectivity" class="slds-cell-wrap" style="vertical-align:top;" headers="d127819e283 ">APG cash drawers, connected via printer port with an RJ45 connector to the
              printer</td>

          </tr>
        </tbody>
      </table>

## Strategic Hardware Partners

Point of Sale on Android and Windows works with hardware from Zebra, Elo, and HP.

For hardware supported on other Point of Sale platforms, see [Supported Hardware for Point of Sale on iOS](https://help.salesforce.com/s/articleView?id=commerce.rt_hw_supported.htm&release=264.0.0&type=5 "Point of Sale on iOS provides certified support for terminals, iPad stands, barcode scanners, printers, and cash drawers.").

#### See Also

- [_Salesforce Help:_ Point of Sale on Android and Windows](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_android_windows.htm&release=264.0.0&type=5 "Point of Sale is available on Android and Windows, in addition to iOS. Use Android or Windows devices for in-store checkout and other retail operations.")
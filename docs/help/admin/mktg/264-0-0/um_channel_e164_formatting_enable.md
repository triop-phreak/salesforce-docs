---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ecfe83fc6b4eb9640c95ecfb1c47ca61dc538dcad2b634810a112e47a47f25f
title: Standardize Phone Numbers to the E.164 Format
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_e164_formatting_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_e164_formatting_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f912c1fbf1dac82ac71b6dd2062eabd9273b8b33fb7d73742f1ee835fd0519c
description: E.164 is an internationally recognized standard that ensures every device has a globally unique number consisting of a plus sign (+), country code, and phone number. For example, +14155552671. For best results, turn on automatic E.164 formatting for your phone numbers.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Standardize Phone Numbers to the E.164 Format

E.164 is an internationally recognized standard that ensures every device has a globally unique number consisting of a plus sign (+), country code, and phone number. For example, +14155552671. For best results, turn on automatic E.164 formatting for your phone numbers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for RCS, SMS, and WhatsApp is available in: <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Marketing Cloud <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

When tracking consent for messaging channels, phone numbers are stored using the E.164 international standard format. When you enable automatic E.164 formatting, any phone number without a country code is converted to the E.164 standard based on your selected default country. These updates can help prevent delivery failures and routing errors.

You can configure E.164 phone number formatting per business unit. Setting a local default country prefix, such as +1 for the US or +44 for the UK, allows you to import local number formats that automatically align with that business unit's SMS, WhatsApp, and RCS channels.

Consent evaluation requires an exact E.164 match. When formatting is enabled, the system automatically removes special characters, spaces, and hyphens before appending the default country prefix. If the formatted number doesn't match the number in consent records, the message isn't delivered.

E.164 formatting uses a static default country per business unit and doesn't support dynamic, field-driven selection. If a business unit processes numbers from multiple countries, you must format the phone numbers in E.164 before import to prevent routing failures. You can disable E.164 formatting in **Unified Messaging Setup** at any time or re-enable it with a new default country.

## Examples of E.164 Format Phone Numbers

To comply with the E.164 standard, phone numbers include a country code followed by the subscriber number.

  
| Country | Country Code | E.164 Format |
| --- | --- | --- |
| United States | 1 | +14155552671 |
| Australia | 61 | +61293512222 |
| France | 33 | +33143122222 |
| Japan | 81 | +81335810101 |
| Germany | 49 | +49302270 |
| India | 91 | +912222721234 |

## Turn On E.164 Formatting

Automatically format phone numbers that lack a country code to the E.164 standard based on your default country.

1. From Setup, in the Quick Find box, enter Unified Messaging, and then select **E.164 Formatting**.
2. Turn on automatic E.164 Formatting.
3. Select a **Default Country** to apply E.164 formatting.
4. Save your changes.
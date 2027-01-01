---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87250d6c29b28695af1ebf35dbfce729f4e8827852df4aac4a546583e34d88fe
title: Quick Actions Card Localization and Modeling Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_lwc_qa_card_modeling_styling_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_lwc_qa_card_modeling_styling_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40d2a8eaebdde5c71aabca67a1dfb59312e2a396aaaf0b1eb585a99f750dcfc2
description: Before you model the Quick Actions card, review the use of custom icons, access rights, and UI elements. Understand the user profile language and locale settings, custom labels, and message settings to use for the Quick Actions card.
products:
  - Consumer Goods
release: "264"
---
# Quick Actions Card Localization and Modeling Considerations

Before you model the Quick Actions card, review the use of custom icons, access rights, and UI elements. Understand the user profile language and locale settings, custom labels, and message settings to use for the Quick Actions card.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Locale and Translation

- Label translation:
    - You can translate the label to any language supported by Salesforce. Right-to-left (RTL) languages aren’t currently supported.
    - Use the [Custom Labels](https://help.salesforce.com/s/articleView?id=ind.admin_localize_labels.htm&language=en_US) setting in Salesforce to add translations for the quick action labels, card title, LWCs, and the overlay message when the app is offline. Ensure that the language settings in Salesforce and the CG Cloud mobile app are the same.
    - The `CGCLOUD_MOBILE_QUICKACTIONS_TITLE` custom label localizes the QA card title. The custom labels `CGCLOUD_MOBILE_QUICKACTIONS_OFFLINE_HEADER` and `CGCLOUD_MOBILE_QUICKACTIONS_OFFLINE_SUBTEXT` show the localized offline message title and subtext when the device is offline.
    - If a translated label for a quick action doesn’t exist in the Custom Labels settings, the app uses the label set in Salesforce. If there’s no label set in Salesforce, the mobile app defaults to Quick Actions.
- The Quick Actions card's title and offline messages are shown in the language you set in the mobile app. When you open an LWC page in the mobile app, its content is also rendered in the mobile app locale. The Quick Actions card renders the global quick action labels in the language that is set in the user profile in CG Cloud. The LWC page content is rendered only if LWC supports the configured language.
- Variations in device and Salesforce user settings such as, locale, time zone, language, and date format differences might cause unexpected outcomes. Additionally, incorrect form factor detection could lead to improper rendering of certain LWCs. LWC developers are responsible for managing such potential inconsistencies.

## Modeling Considerations

- The Quick Actions card is a default card and appears when the predefined setup criteria are met. This card can't be hidden or customized.
- The Quick Actions card doesn’t support the action bar, link bar, status color, and info text UI elements.
- You can’t modify edit and access rights on the Quick Actions card.
- The Quick Actions card doesn't support custom icons for global quick actions.
- If you use SVG images as background images from a theme for the Quick Actions card container, those images aren't rendered in the mobile app. The app replaces SVG images with the default mobile framework image.
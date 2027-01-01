---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d43d75442a3fe3231d6e2fc0a9864216b9afa4f87c3c5d5a6ad00ad314d6d283
title: User Locale and Visit Engagement Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_locale_field_display.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_locale_field_display.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53b16b7c89b9fa309f526a396689d1d4920737ede0cb58753f2e45c136b98915
description: Your users' locale settings affect which fields appear on the Visit Engagement page. This visibility is independent of page layouts, field-level security, and related-list configurations.
products:
  - Life Sciences
release: "264"
---
# User Locale and Visit Engagement Fields

Your users' locale settings affect which fields appear on the Visit Engagement page. This visibility is independent of page layouts, field-level security, and related-list configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

If fields such as Product ID, Production Batch ID, or Requested Quantity don't appear on the Visit Engagement page on the desktop site but appear correctly in the mobile app, check the user's locale setting. Verify this setting before investigating page layouts or permissions. Certain unsupported locale variants can cause fields to render incorrectly on the web interface.

## Unsupported Locale Variants

Salesforce supports locales in _Language (Region)_ format, such as English (United States) or English (India), but doesn't support _Language (Region, Currency)_ variants—for example, Spanish (Spain, Euro) or French (France, Euro)—which cause certain fields to appear incorrectly on the Visit Engagement page in the desktop site. The same fields appear correctly when the user accesses the page on the Life Sciences Cloud mobile app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The unsupported locale variant itself causes this behavior, not a misconfiguration of page layouts, related-list settings, or field-level security. Verifying those settings doesn't resolve the issue.

## Supported Locales for Life Sciences Customer Engagement Visits

Assign Life Sciences Customer Engagement users a locale in _Language (Region)_ format, such as English (United States) or English (India). Salesforce doesn't support locales in _Language (Region, Currency)_ format, which cause field display issues on the Visit Engagement page.

- **[Resolve Field Display Issues Caused by Unsupported Locale Variants](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_locale_field_display_remediate.htm&release=264.0.0&type=5)**  
    Restore field visibility on the Visit Engagement page. Update the user's locale from an unsupported variant to a standard locale.
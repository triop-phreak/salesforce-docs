---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 932018d382b96d20522a5665f06275bd10e8faa212f8fc068bb6c5fe5a8d55e7
title: Locales Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_locales_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_locales_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c988636336ab88ba1182b4b536aa51ff161468d18a3c98124733c992544da99e
description: Locales determine the display formats for date and time, users’ names, addresses, and commas and periods in numbers. The start day of the week for calendars varies per locale. For single-currency organizations, locales also set the default currency for the organization when you select them in the Currency Locale picklist on the Company Information page.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Locales Overview

Locales determine the display formats for date and time, users’ names, addresses, and commas and periods in numbers. The start day of the week for calendars varies per locale. For single-currency organizations, locales also set the default currency for the organization when you select them in the Currency Locale picklist on the Company Information page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Database.com</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note For unauthenticated guest users, date and time formats on Salesforce Sites are based on the user’s browser settings instead of the user's personal locale.

- **[Go Global with New International Locale Formats](https://help.salesforce.com/s/articleView?id=xcloud.icu_migration_overview.htm&release=264.0.0&type=5)**  
    To keep the Salesforce Platform up to date with the latest international standards, we adopted a new set of locale formats in Winter ’20. Locales control the formats for dates, times, currencies, addresses, names, and numeric values. We currently use International Components for Unicode (ICU) version 71.1, which uses the Unicode Common Locale Data Repository (CLDR) version 41. By default, orgs created before Winter ’20 use the locale formats provided by Oracle’s Java Development Kit (JDK).
- **[Salesforce Supported Locales and ICU Formats](https://help.salesforce.com/s/articleView?id=xcloud.admin_locales_icu.htm&release=264.0.0&type=5)**  
    Salesforce supported locales and their corresponding International Components for Unicode (ICU) formats for name, address, numbers, currencies, dates, and times. We use ICU version 71.1, which uses the Unicode Common Locale Data Repository (CLDR) version 41. These formats are available upon activation of the Enable ICU Formats critical update and require version 45.0 or later of the Salesforce platform API.
- **[Salesforce Supported Locales and JDK Formats](https://help.salesforce.com/s/articleView?id=xcloud.admin_locales_jdk.htm&release=264.0.0&type=5)**  
    Salesforce supported locales and their corresponding Oracle’s Java Development Kit (JDK) formats for name, address, numbers, currencies, dates, and times. We use JDK version 11, which uses Common Locale Data Repository (CLDR) version 33. We replace these formats with the International Components for Unicode (ICU) formats in Spring ’24. Or, now you can adopt the new formats through the Enable ICU Formats release update.

#### See Also

- [Autocomplete Addresses](https://help.salesforce.com/s/articleView?id=xcloud.customize_maps_autocomplete.htm&release=264.0.0&type=5 "When you enable autocomplete addresses, users of Salesforce app, Experience Cloud Aura, and Experience Cloud Lightning Web Runtime (LWR) sites can enter text in address fields and see possible matching addresses in a picklist.")
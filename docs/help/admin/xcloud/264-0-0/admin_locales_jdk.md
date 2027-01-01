---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83ae2ec1fc33ac3d9043e6aa80d03f92ec0585d31a54b3aa20afa6ed0ad01ee6
title: Salesforce Supported Locales and JDK Formats
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_locales_jdk.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_locales_jdk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63cb7fec1f7aa1821810207dff8636117b6fe225b970562cf86568d13f03b510
description: Salesforce supported locales and their corresponding Oracle’s Java Development Kit (JDK) formats for name, address, numbers, currencies, dates, and times. We use JDK version 11, which uses Common Locale Data Repository (CLDR) version 33. We replace these formats with the International Components for Unicode (ICU) formats in Spring ’24. Or, now you can adopt the new formats through the Enable ICU Formats release update.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Salesforce Supported Locales and JDK Formats

Salesforce supported locales and their corresponding Oracle’s Java Development Kit (JDK) formats for name, address, numbers, currencies, dates, and times. We use JDK version 11, which uses Common Locale Data Repository (CLDR) version 33. We replace these formats with the International Components for Unicode (ICU) formats in Spring ’24. Or, now you can adopt the new formats through the Enable ICU Formats release update.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Database.com</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Supported Number, Name, and Address Formats (JDK)](https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_locales_jdk.htm&release=264.0.0&type=5)**  
    Salesforce supported locales with their Oracle Java Development Kit (JDK) formats for numbers, name, and address.
- **[Supported Date and Time Formats (JDK)](https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_date_time_format_jdk.htm&release=264.0.0&type=5)**  
    The start day of the week and Oracle’s Java Development Kit (JDK) date and time formats for each Salesforce supported locale.
- **[Supported Currencies (JDK)](https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_currencies_jdk.htm&release=264.0.0&type=5)**  
    Salesforce supported currencies, listed by locale with Oracle’s Java Development Kit (JDK) formats.

#### See Also

- [Adopt the ICU Locale Formats](https://help.salesforce.com/s/articleView?id=xcloud.icu_migration_how.htm&release=264.0.0&type=5 "The ICU locale format release update is available for all orgs. Review the high-level process to successfully migrate to the new International Components for Unicode (ICU) locale formats. Some of the formats differ from the ones provided by Oracle’s Java Development Kit (JDK). Understand how to determine the impact of changes on your org, and learn about the updates required to support the new formats.")
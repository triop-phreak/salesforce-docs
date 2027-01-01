---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f233d64772b8a8c9ebd004a596b5dbdfbe02173b0123aab5a9b04f56bb7854b
title: Differences Between JDK and ICU Locale Formats
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/icu_migration_format_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.icu_migration_format_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f17a1f4e600131229ae97e63e72aec379c51a6446bf28af8093cd4afd758aaf
description: Here are all the differences between Oracle’s Java Development Kit (JDK) locale formats and the International Components for Unicode (ICU) locale formats. The changes are listed by locale or platform-only language. By default, orgs created before Winter ’20 use the locale formats provided by Oracle’s JDK.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Differences Between JDK and ICU Locale Formats

Here are all the differences between Oracle’s Java Development Kit (JDK) locale formats and the International Components for Unicode (ICU) locale formats. The changes are listed by locale or platform-only language. By default, orgs created before Winter ’20 use the locale formats provided by Oracle’s JDK.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note We recommend viewing this information in Salesforce Help. Not all characters appear correctly in PDFs.

## Differences in Start of Week

For some locales, the start day of the week isn't the same day in ICU and JDK locale formats. To review the differences in start day of the week when switching from JDK to ICU locale formats, see [Identify Changes to the Start Day of the Week when ICU locale formats are enabled](https://help.salesforce.com/s/articleView?id=004333173&type=1&language=en_US).

## Changes to Supported Locale Formats

Supported Locales include a currency. Use them instead of language-only locales whenever possible.

- Not all locales have format changes when migrating from JDK to ICU. Locales without changes aren’t included in the table.
- The table includes all the CLDR locale formats with changes between JDK and ICU. However, not all formats are used in Salesforce. For example, almost all dates on standard Salesforce screens use the short date format, and the medium date format is rarely used, if ever. Similarly, just because you see a format in the list doesn’t mean it’s available for your custom code. For example, the medium date format isn’t available in Apex. We include list possible locale formats because external systems can use formats that aren’t in use in Salesforce.
- Some locales have different formats for Currency and Accounting Currency. Accounting Currency is an ICU format used by accountants and often has a different representation for negative currency values than the standard Currency.
- When using one of the English locales such as English (United States) en\_US, there is a comma between date and time. Example: 1/28/2008 4:30PM with JDK will be 1/28/2008, 4:30PM with the ICU locale formats. In the Salesforce Reports app, when you click on the Date column it sorts the field as date. However, after you export the report to Excel, it is considered as a text field. As a result, it sorts using "String" comparison, instead of “Date” comparison. By removing commas (e.g. Replace All in Excel), fields can be sorted as date.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:28.57142857142857%">
          <col style="width:28.57142857142857%">
          <col style="width:28.57142857142857%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95382e82">LOCALE NAME AND CODE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95382e85">FORMAT TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95382e88">JDK FORMAT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95382e91">ICU FORMAT</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>العربية (الأردن)</p>
              <p style="margin-bottom:0;">ar_JO</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨/٠١/٢٠٠٨ ٠٤:٣٠ م</td>

            <td data-label="ICU FORMAT" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨/٠١/٢٠٠٨ ٠٤:٣٠:٠٥ م</td>

            <td data-label="ICU FORMAT" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨/٠١/٢٠٠٨ غرينتش-٨ ٠٤:٣٠:٠٥ م</td>

            <td data-label="ICU FORMAT" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨/٠١/٢٠٠٨</td>

            <td data-label="ICU FORMAT" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨‏/١‏/٢٠٠٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨/٠١/٢٠٠٨</td>

            <td data-label="ICU FORMAT" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨‏/٠١‏/٢٠٠٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨ كانون الثاني, ٢٠٠٨</td>

            <td data-label="ICU FORMAT" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨ كانون الثاني ٢٠٠٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٠٤:٣٠ م</td>

            <td data-label="ICU FORMAT" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٤:٣٠ م</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>العربية (لبنان)</p>
              <p style="margin-bottom:0;">ar_LB</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨/٠١/٢٠٠٨ ٠٤:٣٠ م</td>

            <td data-label="ICU FORMAT" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨/٠١/٢٠٠٨ ٠٤:٣٠:٠٥ م</td>

            <td data-label="ICU FORMAT" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨/٠١/٢٠٠٨ غرينتش-٨ ٠٤:٣٠:٠٥ م</td>

            <td data-label="ICU FORMAT" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨/٠١/٢٠٠٨</td>

            <td data-label="ICU FORMAT" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨‏/١‏/٢٠٠٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨/٠١/٢٠٠٨</td>

            <td data-label="ICU FORMAT" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨‏/٠١‏/٢٠٠٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨ كانون الثاني, ٢٠٠٨</td>

            <td data-label="ICU FORMAT" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨ كانون الثاني ٢٠٠٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٠٤:٣٠ م</td>

            <td data-label="ICU FORMAT" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٤:٣٠ م</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>العربية (المملكة العربية
                السعودية)</p>
              <p style="margin-bottom:0;">ar_SA</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨/٠١/٢٠٠٨ ٠٤:٣٠ م</td>

            <td data-label="ICU FORMAT" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨/٠١/٢٠٠٨ ٠٤:٣٠:٠٥ م</td>

            <td data-label="ICU FORMAT" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨/٠١/٢٠٠٨ غرينتش-٨ ٠٤:٣٠:٠٥ م</td>

            <td data-label="ICU FORMAT" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨/٠١/٢٠٠٨</td>

            <td data-label="ICU FORMAT" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨‏/١‏/٢٠٠٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨/٠١/٢٠٠٨</td>

            <td data-label="ICU FORMAT" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨‏/٠١‏/٢٠٠٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٢٨ يناير, ٢٠٠٨</td>

            <td data-label="ICU FORMAT" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٢٨ يناير ٢٠٠٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">٠٤:٣٠ م</td>

            <td data-label="ICU FORMAT" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">٤:٣٠ م</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d95382e82 ">
              <p>Belarusian (Belarus)</p>
              <p style="margin-bottom:0;">be_BY</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16.30</td>

            <td data-label="ICU FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16.30.05</td>

            <td data-label="ICU FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008 г., 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16.30.05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008 г.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Monday, 28, January 2008</td>

            <td data-label="ICU FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 January 2008 г.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16.30</td>

            <td data-label="ICU FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Руб1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;Br</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-Руб1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;Br</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Руб1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;Br</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-Руб1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;Br</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>Български (България)</p>
              <p style="margin-bottom:0;">bg_BG</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008 г., 16:30 ч.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008 г., 16:30:05 ч.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 Гринуич-8</td>

            <td data-label="ICU FORMAT" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008 г., 16:30:05 ч.
              Гринуич-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008 г.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008 г.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 януари 2008</td>

            <td data-label="ICU FORMAT" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 януари 2008 г.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16:30</td>

            <td data-label="ICU FORMAT" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30 ч.</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>Català (Espanya)</p>
              <p style="margin-bottom:0;">ca_ES</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 de gen. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 de gen. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 / de gener / 2008</td>

            <td data-label="ICU FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 de gener de 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(1.234.567,57&nbsp;€)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d95382e82 ">
              <p>Čeština (Česko)</p>
              <p style="margin-bottom:0;">cs_CZ</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 1. 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 1. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 Kč</td>

            <td data-label="ICU FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;Kč</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 Kč</td>

            <td data-label="ICU FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;Kč</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 Kč</td>

            <td data-label="ICU FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;Kč</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 Kč</td>

            <td data-label="ICU FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;Kč</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>Dansk (Danmark)</p>
              <p style="margin-bottom:0;">da_DK</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008 16.30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. jan. 2008 16.30.05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008 16.30.05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008</td>

            <td data-label="ICU FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008</td>

            <td data-label="ICU FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. jan. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16:30</td>

            <td data-label="ICU FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16.30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">kr 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;kr.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">kr -1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;kr.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">kr 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;kr.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">kr -1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;kr.</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Deutsch (Österreich)</p>
              <p style="margin-bottom:0;">de_AT</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,567</td>

            <td data-label="ICU FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,567</td>

            <td data-label="ICU FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">€&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-€&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Deutsch (Schweiz)</p>
              <p style="margin-bottom:0;">de_CH</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1'234'567.567</td>

            <td data-label="ICU FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1’234’567.567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1'234'567.567</td>

            <td data-label="ICU FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1’234’567.567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">SFr. 1'234'567.57</td>

            <td data-label="ICU FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">CHF&nbsp;1’234’567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">SFr.-1'234'567.57</td>

            <td data-label="ICU FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">CHF-1’234’567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">SFr. 1'234'567.57</td>

            <td data-label="ICU FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1’234’567.57&nbsp;CHF</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">SFr.-1'234'567.57</td>

            <td data-label="ICU FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1’234’567.57&nbsp;CHF</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>Deutsch (Deutschland)</p>
              <p style="margin-bottom:0;">de_DE</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>Deutsch (Luxemburg)</p>
              <p style="margin-bottom:0;">de_LU</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>Ελληνικά (Κύπρος)</p>
              <p style="margin-bottom:0;">el_CY</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 4:30 ΜΜ</td>

            <td data-label="ICU FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30 μ.μ.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 Ιαν 2008 4:30:05 ΜΜ</td>

            <td data-label="ICU FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Ιαν 2008, 4:30:05 μ.μ.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 4:30:05 ΜΜ PST</td>

            <td data-label="ICU FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30:05 μ.μ. GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 Ιανουάριος 2008</td>

            <td data-label="ICU FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Ιανουαρίου 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 ΜΜ</td>

            <td data-label="ICU FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">4:30 μ.μ.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Ελληνικά (Ελλάδα)</p>
              <p style="margin-bottom:0;">el_GR</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/1/2008 4:30 μμ</td>

            <td data-label="ICU FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30 μ.μ.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 Ιαν 2008 4:30:05 μμ</td>

            <td data-label="ICU FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Ιαν 2008, 4:30:05 μ.μ.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/1/2008 4:30:05 μμ PST</td>

            <td data-label="ICU FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30:05 μ.μ. GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 μμ</td>

            <td data-label="ICU FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">4:30 μ.μ.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Andorra)</p>
              <p style="margin-bottom:0;">en_AD</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-ad" lang="en-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ad" lang="en-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-ad" lang="en-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ad" lang="en-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-ad" lang="en-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-ad" lang="en-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-ad" lang="en-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ad" lang="en-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-ad" lang="en-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-ad" lang="en-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Albania)</p>
              <p style="margin-bottom:0;">en_AL</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 4:30:05 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30:05 PM PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">ALL1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">ALL&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-ALL1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-ALL&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">ALL1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">ALL&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-ALL1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(ALL&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Australia)</p>
              <p style="margin-bottom:0;">en_AU</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008, 4:30:05 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30:05 pm GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">4:30 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">($1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Bosnia &amp;
                Herzegovina)</p>
              <p style="margin-bottom:0;">en_BA</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">BAM1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">BAM&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-BAM1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-BAM&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">BAM1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">BAM&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-BAM1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(BAM&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Barbados)</p>
              <p style="margin-bottom:0;">en_BB</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-bb" lang="en-bb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="en-bb" lang="en-bb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-bb" lang="en-bb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="en-bb" lang="en-bb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008, 4:30:05 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-bb" lang="en-bb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-bb" lang="en-bb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30:05 pm GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-bb" lang="en-bb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-bb" lang="en-bb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Bulgaria)</p>
              <p style="margin-bottom:0;">en_BG</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-bg" lang="en-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-bg" lang="en-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-bg" lang="en-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-bg" lang="en-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-bg" lang="en-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-bg" lang="en-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-bg" lang="en-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-bg" lang="en-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-bg" lang="en-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-bg" lang="en-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Bermuda)</p>
              <p style="margin-bottom:0;">en_BM</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-bm" lang="en-bm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="en-bm" lang="en-bm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-bm" lang="en-bm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="en-bm" lang="en-bm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008, 4:30:05 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-bm" lang="en-bm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-bm" lang="en-bm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30:05 pm GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-bm" lang="en-bm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-bm" lang="en-bm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Brazil)</p>
              <p style="margin-bottom:0;">en_BR</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-br" lang="en-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-br" lang="en-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-br" lang="en-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-br" lang="en-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-br" lang="en-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-br" lang="en-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-br" lang="en-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-br" lang="en-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-br" lang="en-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-R$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-br" lang="en-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(R$1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Canada)</p>
              <p style="margin-bottom:0;">en_CA</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008-01-28, 4:30 p.m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-Jan-2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 4:30:05 p.m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 4:30:05 PST PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008-01-28, 4:30:05 p.m. PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008-01-28</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-Jan-2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">4:30 p.m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">($1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Czechia)</p>
              <p style="margin-bottom:0;">en_CZ</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">CZK1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">CZK&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-CZK1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-CZK&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">CZK1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">CZK&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-CZK1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(CZK&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Estonia)</p>
              <p style="margin-bottom:0;">en_EE</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-ee" lang="en-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ee" lang="en-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-ee" lang="en-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ee" lang="en-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-ee" lang="en-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-ee" lang="en-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-ee" lang="en-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ee" lang="en-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-ee" lang="en-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-ee" lang="en-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Spain)</p>
              <p style="margin-bottom:0;">en_ES</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-es" lang="en-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-es" lang="en-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-es" lang="en-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-es" lang="en-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-es" lang="en-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-es" lang="en-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-es" lang="en-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-es" lang="en-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-es" lang="en-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-es" lang="en-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (France)</p>
              <p style="margin-bottom:0;">en_FR</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-fr" lang="en-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-fr" lang="en-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-fr" lang="en-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-fr" lang="en-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-fr" lang="en-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-fr" lang="en-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-fr" lang="en-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-fr" lang="en-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-fr" lang="en-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-fr" lang="en-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (United
                Kingdom)</p>
              <p style="margin-bottom:0;">en_GB</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-gb" lang="en-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="en-gb" lang="en-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-gb" lang="en-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-Jan-2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="en-gb" lang="en-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-gb" lang="en-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-gb" lang="en-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-gb" lang="en-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-Jan-2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-gb" lang="en-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-gb" lang="en-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-£1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-gb" lang="en-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(£1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Ghana)</p>
              <p style="margin-bottom:0;">en_GH</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-gh" lang="en-gh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="en-gh" lang="en-gh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-gh" lang="en-gh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="en-gh" lang="en-gh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008, 4:30:05 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-gh" lang="en-gh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-gh" lang="en-gh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30:05 pm GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-gh" lang="en-gh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-gh" lang="en-gh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Greece)</p>
              <p style="margin-bottom:0;">en_GR</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-gr" lang="en-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-gr" lang="en-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-gr" lang="en-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-gr" lang="en-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 4:30:05 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-gr" lang="en-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-gr" lang="en-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30:05 PM PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-gr" lang="en-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-gr" lang="en-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Croatia)</p>
              <p style="margin-bottom:0;">en_HR</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Default Currency</td>

            <td data-label="JDK FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Euro: EUR</td>

            <td data-label="ICU FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Kuna: HRK</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">HRK&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-HRK&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">HRK&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(HRK&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Hungary)</p>
              <p style="margin-bottom:0;">en_HU</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">HUF1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">HUF&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-HUF1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-HUF&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">HUF1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">HUF&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-HUF1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(HUF&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Indonesia)</p>
              <p style="margin-bottom:0;">en_ID</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">January 28, 2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 January 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">IDR1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">IDR&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-IDR1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-IDR&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">IDR1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">IDR&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-IDR1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(IDR&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Ireland)</p>
              <p style="margin-bottom:0;">en_IE</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-ie" lang="en-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="en-ie" lang="en-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-ie" lang="en-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-Jan-2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="en-ie" lang="en-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-ie" lang="en-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-ie" lang="en-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-ie" lang="en-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-Jan-2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-ie" lang="en-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-ie" lang="en-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-ie" lang="en-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (India)</p>
              <p style="margin-bottom:0;">en_IN</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-in" lang="en-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/1/2008 4:30 pm</td>

            <td data-label="ICU FORMAT" xml:lang="en-in" lang="en-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-in" lang="en-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 Jan, 2008 4:30:05 pm</td>

            <td data-label="ICU FORMAT" xml:lang="en-in" lang="en-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28-Jan-2008, 4:30:05 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-in" lang="en-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/1/2008 4:30:05 pm GMT-8</td>

            <td data-label="ICU FORMAT" xml:lang="en-in" lang="en-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30:05 pm GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-in" lang="en-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/1/2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-in" lang="en-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-in" lang="en-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 Jan, 2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-in" lang="en-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28-Jan-2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-in" lang="en-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 January, 2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-in" lang="en-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 January 2008</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Iceland)</p>
              <p style="margin-bottom:0;">en_IS</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">ISK1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">ISK&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-ISK1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-ISK&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">ISK1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">ISK&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-ISK1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(ISK&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Italy)</p>
              <p style="margin-bottom:0;">en_IT</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-it" lang="en-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-it" lang="en-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-it" lang="en-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-it" lang="en-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-it" lang="en-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-it" lang="en-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-it" lang="en-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-it" lang="en-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-it" lang="en-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-it" lang="en-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Japan)</p>
              <p style="margin-bottom:0;">en_JP</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-jp" lang="en-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-jp" lang="en-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-jp" lang="en-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-jp" lang="en-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-jp" lang="en-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-jp" lang="en-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-jp" lang="en-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-jp" lang="en-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-jp" lang="en-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-¥1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-jp" lang="en-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(¥1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (South Korea)</p>
              <p style="margin-bottom:0;">en_KR</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-kr" lang="en-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-kr" lang="en-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-kr" lang="en-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-kr" lang="en-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 4:30:05 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-kr" lang="en-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-kr" lang="en-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30:05 PM PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-kr" lang="en-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-₩1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-kr" lang="en-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(₩1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Liechtenstein)</p>
              <p style="margin-bottom:0;">en_LI</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">CHF1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">CHF&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-CHF1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-CHF&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">CHF1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">CHF&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-CHF1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(CHF&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Lithuania)</p>
              <p style="margin-bottom:0;">en_LT</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-lt" lang="en-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-lt" lang="en-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-lt" lang="en-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-lt" lang="en-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-lt" lang="en-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-lt" lang="en-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-lt" lang="en-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-lt" lang="en-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-lt" lang="en-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-lt" lang="en-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Luxembourg)</p>
              <p style="margin-bottom:0;">en_LU</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-lu" lang="en-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-lu" lang="en-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-lu" lang="en-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-lu" lang="en-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-lu" lang="en-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-lu" lang="en-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-lu" lang="en-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-lu" lang="en-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-lu" lang="en-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-lu" lang="en-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Latvia)</p>
              <p style="margin-bottom:0;">en_LV</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Monaco)</p>
              <p style="margin-bottom:0;">en_MC</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-mc" lang="en-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-mc" lang="en-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-mc" lang="en-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-mc" lang="en-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-mc" lang="en-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-mc" lang="en-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-mc" lang="en-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-mc" lang="en-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-mc" lang="en-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-mc" lang="en-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Montenegro)</p>
              <p style="margin-bottom:0;">en_ME</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-me" lang="en-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-me" lang="en-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-me" lang="en-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-me" lang="en-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-me" lang="en-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-me" lang="en-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-me" lang="en-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-me" lang="en-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-me" lang="en-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-me" lang="en-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (North
                Macedonia)</p>
              <p style="margin-bottom:0;">en_MK</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">MKD1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">MKD&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-MKD1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-MKD&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">MKD1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">MKD&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-MKD1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(MKD&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Malta)</p>
              <p style="margin-bottom:0;">en_MT</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-mt" lang="en-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="en-mt" lang="en-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-mt" lang="en-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 Jan 2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="en-mt" lang="en-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-mt" lang="en-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-mt" lang="en-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-mt" lang="en-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-mt" lang="en-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Mexico)</p>
              <p style="margin-bottom:0;">en_MX</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-mx" lang="en-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-mx" lang="en-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-mx" lang="en-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-mx" lang="en-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-mx" lang="en-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-mx" lang="en-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-mx" lang="en-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-mx" lang="en-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-mx" lang="en-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-MX$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-mx" lang="en-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(MX$1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Malaysia)</p>
              <p style="margin-bottom:0;">en_MY</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-my" lang="en-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="en-my" lang="en-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-my" lang="en-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="en-my" lang="en-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008, 4:30:05 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-my" lang="en-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-my" lang="en-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30:05 pm GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-my" lang="en-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-my" lang="en-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Nigeria)</p>
              <p style="margin-bottom:0;">en_NG</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-ng" lang="en-ng" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="en-ng" lang="en-ng" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-ng" lang="en-ng" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="en-ng" lang="en-ng" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-ng" lang="en-ng" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-ng" lang="en-ng" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-ng" lang="en-ng" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-ng" lang="en-ng" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Norway)</p>
              <p style="margin-bottom:0;">en_NO</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">NOK1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">NOK&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-NOK1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-NOK&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">NOK1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">NOK&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-NOK1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(NOK&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (New Zealand)</p>
              <p style="margin-bottom:0;">en_NZ</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-nz" lang="en-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-nz" lang="en-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-nz" lang="en-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-nz" lang="en-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30:05 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-nz" lang="en-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-nz" lang="en-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30:05 pm GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-nz" lang="en-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-nz" lang="en-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">4:30 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-nz" lang="en-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-nz" lang="en-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">($1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Philippines)</p>
              <p style="margin-bottom:0;">en_PH</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 4:30:05 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30:05 PM PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01 28, 2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Php1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">₱1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(Php1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-₱1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Php1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">₱1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(Php1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(₱1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Poland)</p>
              <p style="margin-bottom:0;">en_PL</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">PLN1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">PLN&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-PLN1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-PLN&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">PLN1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">PLN&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-PLN1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(PLN&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Portugal)</p>
              <p style="margin-bottom:0;">en_PT</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-pt" lang="en-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-pt" lang="en-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-pt" lang="en-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-pt" lang="en-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-pt" lang="en-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-pt" lang="en-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-pt" lang="en-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-pt" lang="en-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-pt" lang="en-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-pt" lang="en-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Romania)</p>
              <p style="margin-bottom:0;">en_RO</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">RON1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">RON&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-RON1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-RON&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">RON1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">RON&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-RON1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(RON&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Serbia)</p>
              <p style="margin-bottom:0;">en_RS</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">RSD1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">RSD&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-RSD1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-RSD&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">RSD1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">RSD&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-RSD1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(RSD&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Saudi Arabia)</p>
              <p style="margin-bottom:0;">en_SA</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 4:30:05 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30:05 PM PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">SAR1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">SAR&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-SAR1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-SAR&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">SAR1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">SAR&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-SAR1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(SAR&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Singapore)</p>
              <p style="margin-bottom:0;">en_SG</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008, 4:30:05 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30:05 pm GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 January, 2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 January 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">4:30 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">($1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Slovakia)</p>
              <p style="margin-bottom:0;">en_SK</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-sk" lang="en-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-sk" lang="en-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-sk" lang="en-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-sk" lang="en-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-sk" lang="en-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-sk" lang="en-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-sk" lang="en-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-sk" lang="en-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-sk" lang="en-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-sk" lang="en-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Thailand)</p>
              <p style="margin-bottom:0;">en_TH</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2551 BE, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2551 BE, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2551 BE, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2551 BE</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2551 BE</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">January 28, 2008</td>

            <td data-label="ICU FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">January 28, 2551 BE</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">THB1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">THB&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-THB1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-THB&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">THB1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">THB&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-THB1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(THB&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Turkey)</p>
              <p style="margin-bottom:0;">en_TR</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">TRY1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">TRY&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-TRY1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-TRY&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">TRY1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">TRY&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-TRY1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(TRY&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (Taiwan)</p>
              <p style="margin-bottom:0;">en_TW</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-tw" lang="en-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-tw" lang="en-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-tw" lang="en-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-tw" lang="en-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 4:30:05 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-tw" lang="en-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-tw" lang="en-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30:05 PM PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-tw" lang="en-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-NT$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-tw" lang="en-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(NT$1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (United States)</p>
              <p style="margin-bottom:0;">en_US</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-us" lang="en-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-us" lang="en-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-us" lang="en-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-us" lang="en-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 4:30:05 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-us" lang="en-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="en-us" lang="en-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30:05 PM PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-us" lang="en-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">($1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="en-us" lang="en-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>English (South Africa)</p>
              <p style="margin-bottom:0;">en_ZA</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008/01/28 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/01/28, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 Jan 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008/01/28 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/01/28, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1,234,567.567</td>

            <td data-label="ICU FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1,234,567.567</td>

            <td data-label="ICU FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">R 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">R&nbsp;1&nbsp;234&nbsp;567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">R-1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-R&nbsp;1&nbsp;234&nbsp;567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">R 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">R&nbsp;1&nbsp;234&nbsp;567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">R-1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(R&nbsp;1&nbsp;234&nbsp;567,57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Andorra)</p>
              <p style="margin-bottom:0;">es_AD</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-ene-2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-ene-2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">EUR1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(EUR1.234.567,57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">EUR1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(EUR1.234.567,57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Argentina)</p>
              <p style="margin-bottom:0;">es_AR</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">$1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">DOCSPORTALPRESERVEDHTML0TOKENnbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">$-1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-DOCSPORTALPRESERVEDHTML0TOKENnbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">$1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">DOCSPORTALPRESERVEDHTML0TOKENnbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">$-1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(DOCSPORTALPRESERVEDHTML0TOKENnbsp;1.234.567,57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Bolivia)</p>
              <p style="margin-bottom:0;">es_BO</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008 04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008 04:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene de 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008 04:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene de 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">B$1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Bs&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(B$1.234.567,57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-Bs&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">B$1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Bs&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(B$1.234.567,57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-Bs&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Chile)</p>
              <p style="margin-bottom:0;">es_CL</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-cl" lang="es-cl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="es-cl" lang="es-cl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28-01-2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-cl" lang="es-cl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-cl" lang="es-cl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28-01-2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-cl" lang="es-cl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Ch$1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-cl" lang="es-cl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-cl" lang="es-cl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Ch$-1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-cl" lang="es-cl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$-1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-cl" lang="es-cl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Ch$1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-cl" lang="es-cl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-cl" lang="es-cl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Ch$-1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-cl" lang="es-cl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Colombia)</p>
              <p style="margin-bottom:0;">es_CO</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30:05 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30:05 p.&nbsp;m. GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">4:30 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">$1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">DOCSPORTALPRESERVEDHTML0TOKENnbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">($1.234.567,57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-DOCSPORTALPRESERVEDHTML0TOKENnbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">($1.234.567,57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Costa Rica)</p>
              <p style="margin-bottom:0;">es_CR</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1,234,567.567</td>

            <td data-label="ICU FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1,234,567.567</td>

            <td data-label="ICU FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">C1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">₡1&nbsp;234&nbsp;567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(C1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-₡1&nbsp;234&nbsp;567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">C1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">₡1&nbsp;234&nbsp;567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(C1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-₡1&nbsp;234&nbsp;567,57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (República
                Dominicana)</p>
              <p style="margin-bottom:0;">es_DO</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008 4:30:05 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30:05 p.&nbsp;m. GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">4:30 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(RD$1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-RD$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Ecuador)</p>
              <p style="margin-bottom:0;">es_EC</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-ec" lang="es-ec" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="es-ec" lang="es-ec" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-ec" lang="es-ec" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="es-ec" lang="es-ec" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-ec" lang="es-ec" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-ec" lang="es-ec" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-ec" lang="es-ec" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-ec" lang="es-ec" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-ec" lang="es-ec" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-ec" lang="es-ec" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-ec" lang="es-ec" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">$-1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ec" lang="es-ec" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Ecuador,
                ECS)</p>
              <p style="margin-bottom:0;">es_EC_ECS</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-ec-ecs" lang="es-ec-ecs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">ECS1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ec-ecs" lang="es-ec-ecs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">ECS&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-ec-ecs" lang="es-ec-ecs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">ECS1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ec-ecs" lang="es-ec-ecs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">ECS&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-ec-ecs" lang="es-ec-ecs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">ECS-1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ec-ecs" lang="es-ec-ecs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-ECS&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (España)</p>
              <p style="margin-bottom:0;">es_ES</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-ene-2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-ene-2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Guatemala)</p>
              <p style="margin-bottom:0;">es_GT</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Q1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Q&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(Q1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-Q&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Q1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Q&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(Q1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-Q&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Honduras)</p>
              <p style="margin-bottom:0;">es_HN</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008 04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008 04:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008 04:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">L1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">L&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(L1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-L&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">L1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">L&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(L1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-L&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (México)</p>
              <p style="margin-bottom:0;">es_MX</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-mx" lang="es-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-mx" lang="es-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-mx" lang="es-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-mx" lang="es-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-mx" lang="es-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-mx" lang="es-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-mx" lang="es-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-mx" lang="es-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-mx" lang="es-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-mx" lang="es-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Nicaragua)</p>
              <p style="margin-bottom:0;">es_NI</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008 04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008 04:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008 04:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">$C1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">C$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">($C1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-C$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">$C1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">C$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">($C1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-C$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Panamá)</p>
              <p style="margin-bottom:0;">es_PA</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01/28/2008 04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">01/28/2008, 4:30 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01/28/2008 04:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">01/28/2008 4:30:05 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01/28/2008 04:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">01/28/2008, 4:30:05 p.&nbsp;m. GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">4:30 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">B1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">B/.&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(B1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-B/.&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">B1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">B/.&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(B1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-B/.&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Perú)</p>
              <p style="margin-bottom:0;">es_PE</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-pe" lang="es-pe" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30 p.&nbsp;m.</td>

            <td data-label="ICU FORMAT" xml:lang="es-pe" lang="es-pe" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-pe" lang="es-pe" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 p.&nbsp;m.</td>

            <td data-label="ICU FORMAT" xml:lang="es-pe" lang="es-pe" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene. 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-pe" lang="es-pe" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 p.&nbsp;m. GMT-8</td>

            <td data-label="ICU FORMAT" xml:lang="es-pe" lang="es-pe" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-pe" lang="es-pe" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-pe" lang="es-pe" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-pe" lang="es-pe" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">04:30 p.&nbsp;m.</td>

            <td data-label="ICU FORMAT" xml:lang="es-pe" lang="es-pe" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Puerto Rico)</p>
              <p style="margin-bottom:0;">es_PR</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008 04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">01/28/2008, 4:30 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008 04:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">01/28/2008 4:30:05 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008 04:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">01/28/2008, 4:30:05 p.&nbsp;m. GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">01/28/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">01/28/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">4:30 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">($1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">($1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Paraguay)</p>
              <p style="margin-bottom:0;">es_PY</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene. 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">G1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Gs.&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(G1.234.567,57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Gs.&nbsp;-1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">G1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Gs.&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(G1.234.567,57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-Gs.&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (El Salvador)</p>
              <p style="margin-bottom:0;">es_SV</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008 04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008 04:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008 04:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">01-28-2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">USD1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(USD1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">USD1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(USD1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Estados
                Unidos)</p>
              <p style="margin-bottom:0;">es_US</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 p.m.</td>

            <td data-label="ICU FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">ene 28, 2008 4:30:05 p.m.</td>

            <td data-label="ICU FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008, 4:30:05 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 p.m. PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30:05 p.&nbsp;m. PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">ene 28, 2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 p.m.</td>

            <td data-label="ICU FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">4:30 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">US$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(US$1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">US$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(US$1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Uruguay)</p>
              <p style="margin-bottom:0;">es_UY</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene. 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">NU$ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">DOCSPORTALPRESERVEDHTML0TOKENnbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(NU$1.234.567,57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-DOCSPORTALPRESERVEDHTML0TOKENnbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">NU$ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">DOCSPORTALPRESERVEDHTML0TOKENnbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(NU$1.234.567,57)</td>

            <td data-label="ICU FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(DOCSPORTALPRESERVEDHTML0TOKENnbsp;1.234.567,57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>Español (Venezuela)</p>
              <p style="margin-bottom:0;">es_VE</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene. 2008 4:30:05 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 04:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30:05 p.&nbsp;m. GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ene. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">04:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">4:30 p.&nbsp;m.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Bs.S.1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Bs.S&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Bs.S. -1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Bs.S-1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Bs.S.1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Bs.S&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Bs.S. -1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-Bs.S&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Eesti (Eesti)</p>
              <p style="margin-bottom:0;">et_EE</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. jaan 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008 16:30:05 GMT −8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. jaan 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">esmaspäev, 28. jaanuar 2008. a</td>

            <td data-label="ICU FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. jaanuar 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,567</td>

            <td data-label="ICU FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(1&nbsp;234&nbsp;567,57&nbsp;€)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Suomi (Suomi)</p>
              <p style="margin-bottom:0;">fi_FI</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008 16.30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008 klo 16.30.05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 klo 16.30.05</td>

            <td data-label="ICU FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008 16.30.05 UTC-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16:30</td>

            <td data-label="ICU FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16.30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,567</td>

            <td data-label="ICU FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Français (Belgique)</p>
              <p style="margin-bottom:0;">fr_BE</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-janv.-2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 janv. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008 16:30:05 UTC−8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-janv.-2008</td>

            <td data-label="ICU FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 janv. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,567</td>

            <td data-label="ICU FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1 234 567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,567</td>

            <td data-label="ICU FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1 234 567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1 234 567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1 234 567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1 234 567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(1 234 567,57&nbsp;€)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Français (Canada)</p>
              <p style="margin-bottom:0;">fr_CA</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-01-28 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008-01-28 16 h 30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-01-28 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 janv. 2008, 16 h 30 min 05 s</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-01-28 16:30:05 HNP</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008-01-28 16 h 30 min 05 s HNP</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-01-28</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 janv. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16:30</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16 h 30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 $</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;$</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(1&nbsp;234&nbsp;567,57$)</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;$</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 $</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;$</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(1&nbsp;234&nbsp;567,57$)</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(1&nbsp;234&nbsp;567,57&nbsp;$)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Français (Suisse)</p>
              <p style="margin-bottom:0;">fr_CH</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 janv. 2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 janv. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008 16:30:05 UTC−8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28. janvier 2008</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 janvier 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1'234'567.567</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1 234 567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1'234'567.567</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1 234 567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">SFr. 1'234'567.57</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1 234 567.57&nbsp;CHF</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">SFr.-1'234'567.57</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1 234 567.57&nbsp;CHF</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">SFr. 1'234'567.57</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1 234 567.57&nbsp;CHF</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">SFr.-1'234'567.57</td>

            <td data-label="ICU FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(1 234 567.57&nbsp;CHF)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Français (France)</p>
              <p style="margin-bottom:0;">fr_FR</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 janv. 2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 janv. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008 16:30:05 UTC−8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,567</td>

            <td data-label="ICU FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1 234 567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,567</td>

            <td data-label="ICU FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1 234 567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1 234 567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1 234 567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1 234 567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(1 234 567,57&nbsp;€)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e82 ">
              <p>Gaeilge (Éire)</p>
              <p style="margin-bottom:0;">ga_IE</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ga-ie" lang="ga-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ga-ie" lang="ga-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e82 ">
              <p>हिन्दी (भारत)</p>
              <p style="margin-bottom:0;">hi_IN</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="hi-in" lang="hi-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/1/2008 4:30 pm</td>

            <td data-label="ICU FORMAT" xml:lang="hi-in" lang="hi-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="hi-in" lang="hi-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 जन॰, 2008 4:30:05 pm</td>

            <td data-label="ICU FORMAT" xml:lang="hi-in" lang="hi-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 जन॰ 2008, 4:30:05 pm</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="hi-in" lang="hi-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/1/2008 4:30:05 pm GMT-8</td>

            <td data-label="ICU FORMAT" xml:lang="hi-in" lang="hi-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008, 4:30:05 pm GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="hi-in" lang="hi-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 जन॰, 2008</td>

            <td data-label="ICU FORMAT" xml:lang="hi-in" lang="hi-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 जन॰ 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="hi-in" lang="hi-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 जनवरी, 2008</td>

            <td data-label="ICU FORMAT" xml:lang="hi-in" lang="hi-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 जनवरी 2008</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>Hmong (United States)</p>
              <p style="margin-bottom:0;">hmn_US</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 4:30:05 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30:05 PM PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">USD 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-USD 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">USD 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-USD 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">($1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d95382e82 ">
              <p>Hrvatski (Hrvatska)</p>
              <p style="margin-bottom:0;">hr_HR</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008. 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 01. 2008. 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008. 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. sij 2008. 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008. 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 01. 2008. 16:30:05 GMT -8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008.</td>

            <td data-label="ICU FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 01. 2008.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008.</td>

            <td data-label="ICU FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. sij 2008.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008. siječnja 28</td>

            <td data-label="ICU FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. siječnja 2008.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,567</td>

            <td data-label="ICU FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1.234.567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;EUR</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1.234.567,57&nbsp;EUR</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;EUR</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1.234.567,57&nbsp;EUR</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d95382e82 ">
              <p>Hrvatski (Hrvatska,
                HRK)</p>
              <p style="margin-bottom:0;">hr_HR_HRK</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="hr-hr-hrk" lang="hr-hr-hrk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Kn 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hr-hr-hrk" lang="hr-hr-hrk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;kn</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hr-hr-hrk" lang="hr-hr-hrk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-Kn 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hr-hr-hrk" lang="hr-hr-hrk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1.234.567,57&nbsp;kn</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="hr-hr-hrk" lang="hr-hr-hrk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Kn 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hr-hr-hrk" lang="hr-hr-hrk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;kn</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hr-hr-hrk" lang="hr-hr-hrk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-Kn 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hr-hr-hrk" lang="hr-hr-hrk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1.234.567,57&nbsp;kn</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Haitian Creole (Haiti)</p>
              <p style="margin-bottom:0;">ht_HT</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">HTG 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">HTG&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-HTG 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-HTG&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">HTG 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">HTG&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-HTG 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(HTG&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>Haitian Creole (United
                States)</p>
              <p style="margin-bottom:0;">ht_US</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 4:30:05 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30:05 PM PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">USD 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-USD 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">USD 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-USD 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">($1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Magyar (Magyarország)</p>
              <p style="margin-bottom:0;">hu_HU</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008.01.28. 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008. 01. 28. 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008.01.28. 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008. jan. 28. 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008.01.28. 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008. 01. 28. 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008.01.28.</td>

            <td data-label="ICU FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008. 01. 28.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008.01.28.</td>

            <td data-label="ICU FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008. jan. 28.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 Ft</td>

            <td data-label="ICU FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;Ft</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 Ft</td>

            <td data-label="ICU FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;Ft</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 Ft</td>

            <td data-label="ICU FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;Ft</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 Ft</td>

            <td data-label="ICU FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;Ft</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Indonesia (Indonesia)</p>
              <p style="margin-bottom:0;">in_ID</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008 16.30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 Jan 2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008 16.30.05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008 16.30.05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16:30</td>

            <td data-label="ICU FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16.30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Rp1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Rp&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-Rp1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-Rp&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Rp1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Rp&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-Rp1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-Rp&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Íslenska (Ísland)</p>
              <p style="margin-bottom:0;">is_IS</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. jan. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. jan. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 kr.</td>

            <td data-label="ICU FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;ISK</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 kr.</td>

            <td data-label="ICU FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;ISK</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 kr.</td>

            <td data-label="ICU FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;ISK</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 kr.</td>

            <td data-label="ICU FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;ISK</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d95382e82 ">
              <p>Italiano (Svizzera)</p>
              <p style="margin-bottom:0;">it_CH</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-gen-2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 gen 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-gen-2008</td>

            <td data-label="ICU FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 gen 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28. gennaio 2008</td>

            <td data-label="ICU FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 gennaio 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1'234'567.567</td>

            <td data-label="ICU FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1’234’567.567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1'234'567.567</td>

            <td data-label="ICU FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1’234’567.567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">SFr. 1'234'567.57</td>

            <td data-label="ICU FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">CHF&nbsp;1’234’567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">SFr.-1'234'567.57</td>

            <td data-label="ICU FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">CHF-1’234’567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">SFr. 1'234'567.57</td>

            <td data-label="ICU FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1’234’567.57&nbsp;CHF</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">SFr.-1'234'567.57</td>

            <td data-label="ICU FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1’234’567.57&nbsp;CHF</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Italiano (Italia)</p>
              <p style="margin-bottom:0;">it_IT</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16.30</td>

            <td data-label="ICU FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-gen-2008 16.30.05</td>

            <td data-label="ICU FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 gen 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16.30.05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-gen-2008</td>

            <td data-label="ICU FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 gen 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16.30</td>

            <td data-label="ICU FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d95382e82 ">
              <p>עברית (ישראל)</p>
              <p style="margin-bottom:0;">iw_IL</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16:30 28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16:30:05 28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 בינו׳ 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16:30:05 PST 28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008, 16:30:05 GMT-8‎</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 בינו׳ 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 ינואר 2008</td>

            <td data-label="ICU FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 בינואר 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1,234,567.567</td>

            <td data-label="ICU FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">‎-1,234,567.567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1,234,567.57 ש"ח</td>

            <td data-label="ICU FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">‏1,234,567.57&nbsp;₪</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1,234,567.57 ש"ח</td>

            <td data-label="ICU FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">‏‎-1,234,567.57&nbsp;₪</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1,234,567.57 ש"ח</td>

            <td data-label="ICU FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1,234,567.57&nbsp;₪</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1,234,567.57 ש"ח</td>

            <td data-label="ICU FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">‎-1,234,567.57&nbsp;₪</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d95382e82 ">
              <p>日本語 (日本)</p>
              <p style="margin-bottom:0;">ja_JP</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ja-jp" lang="ja-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008/01/28 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="ja-jp" lang="ja-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/01/28 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ja-jp" lang="ja-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008/01/28</td>

            <td data-label="ICU FORMAT" xml:lang="ja-jp" lang="ja-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ja-jp" lang="ja-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-￥1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ja-jp" lang="ja-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(￥1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>한국어(대한민국)</p>
              <p style="margin-bottom:0;">ko_KR</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008. 1. 28 오후 4:30</td>

            <td data-label="ICU FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008. 1. 28. 오후 4:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008. 1. 28 오후 4:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008. 1. 28. 오후 4:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008. 1. 28 오후 4시 30분 05초</td>

            <td data-label="ICU FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008. 1. 28. 오후 4시 30분 5초 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008. 1. 28</td>

            <td data-label="ICU FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008. 1. 28.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008. 1. 28</td>

            <td data-label="ICU FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008. 1. 28.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008년 1월 28일 (월)</td>

            <td data-label="ICU FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008년 1월 28일</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">￦1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">₩1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-￦1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-₩1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">￦1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">₩1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-￦1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(₩1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d95382e82 ">
              <p>Lietuvių (Lietuva)</p>
              <p style="margin-bottom:0;">lt_LT</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008.1.28 16.30</td>

            <td data-label="ICU FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008-01-28 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-01-28 16.30.05</td>

            <td data-label="ICU FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008-01-28 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008.1.28 16.30.05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008-01-28 16:30:05 GMT−8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008.1.28</td>

            <td data-label="ICU FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008-01-28</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Pirmadienis, 2008, sausio 28</td>

            <td data-label="ICU FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008 m. sausio 28 d.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16.30</td>

            <td data-label="ICU FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Latviešu (Latvija)</p>
              <p style="margin-bottom:0;">lv_LV</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008. gada 28. janv. 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008. gada 28. janv.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">pirmdiena, 2008, 28 janvāris</td>

            <td data-label="ICU FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008. gada 28. janvāris</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Македонски (Северна
                Македонија)</p>
              <p style="margin-bottom:0;">mk_MK</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008, во 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30:</td>

            <td data-label="ICU FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008, во 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008, во 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28, јануари 2008</td>

            <td data-label="ICU FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 јануари 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(1.234.567,567)</td>

            <td data-label="ICU FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Den 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;ден.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-Den 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;ден.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Den 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;ден.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-Den 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;ден.</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Melayu (Malaysia)</p>
              <p style="margin-bottom:0;">ms_MY</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30 PTG</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 Januari 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008, 4:30:05 PTG</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 4:30:05 PTG GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 Januari 2008</td>

            <td data-label="ICU FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Jan 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">4:30 PTG</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">RM1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">RM&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(RM1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-RM&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">RM1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">RM&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(RM1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(RM&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e82 ">
              <p>Malti (Malta)</p>
              <p style="margin-bottom:0;">mt_MT</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="mt-mt" lang="mt-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="mt-mt" lang="mt-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d95382e82 ">
              <p>Nederlands (België)</p>
              <p style="margin-bottom:0;">nl_BE</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="nl-be" lang="nl-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-jan-2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="nl-be" lang="nl-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 jan. 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="nl-be" lang="nl-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-jan-2008</td>

            <td data-label="ICU FORMAT" xml:lang="nl-be" lang="nl-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 jan. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="nl-be" lang="nl-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="nl-be" lang="nl-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">€&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="nl-be" lang="nl-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="nl-be" lang="nl-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">€&nbsp;-1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="nl-be" lang="nl-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="nl-be" lang="nl-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">€&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="nl-be" lang="nl-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="nl-be" lang="nl-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€&nbsp;1.234.567,57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Nederlands (Nederland)</p>
              <p style="margin-bottom:0;">nl_NL</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-1-2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28-01-2008 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-jan-2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 jan. 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-1-2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28-01-2008 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-1-2008</td>

            <td data-label="ICU FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28-01-2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-jan-2008</td>

            <td data-label="ICU FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 jan. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">€&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1.234.567,57-</td>

            <td data-label="ICU FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">€&nbsp;-1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">€&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1.234.567,57-</td>

            <td data-label="ICU FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(€&nbsp;1.234.567,57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Norsk (Norge)</p>
              <p style="margin-bottom:0;">no_NO</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.jan.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. jan. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.jan.2008</td>

            <td data-label="ICU FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. jan. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,567</td>

            <td data-label="ICU FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">kr 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">kr&nbsp;1&nbsp;234&nbsp;567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">kr -1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">kr&nbsp;−1&nbsp;234&nbsp;567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">kr 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">kr&nbsp;1&nbsp;234&nbsp;567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">kr -1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(kr&nbsp;1&nbsp;234&nbsp;567,57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Polski (Polska)</p>
              <p style="margin-bottom:0;">pl_PL</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-01-28 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 sty 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-01-28</td>

            <td data-label="ICU FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 sty 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 zł</td>

            <td data-label="ICU FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;zł</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 zł</td>

            <td data-label="ICU FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;zł</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 zł</td>

            <td data-label="ICU FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;zł</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 zł</td>

            <td data-label="ICU FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(1&nbsp;234&nbsp;567,57&nbsp;zł)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Português (Brasil)</p>
              <p style="margin-bottom:0;">pt_BR</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 de jan. de 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 16h30min5s PST</td>

            <td data-label="ICU FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 de jan. de 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 de Janeiro de 2008</td>

            <td data-label="ICU FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 de janeiro de 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">R$ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">RDOCSPORTALPRESERVEDHTML0TOKENnbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-R$ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-RDOCSPORTALPRESERVEDHTML0TOKENnbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">R$ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">RDOCSPORTALPRESERVEDHTML0TOKENnbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-R$ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-RDOCSPORTALPRESERVEDHTML0TOKENnbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d95382e82 ">
              <p>Português (Portugal)</p>
              <p style="margin-bottom:0;">pt_PT</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/jan/2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008</td>

            <td data-label="ICU FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/jan/2008</td>

            <td data-label="ICU FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 de Janeiro de 2008</td>

            <td data-label="ICU FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 de janeiro de 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,567</td>

            <td data-label="ICU FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,567</td>

            <td data-label="ICU FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(1&nbsp;234&nbsp;567,57&nbsp;€)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Română (România)</p>
              <p style="margin-bottom:0;">ro_RO</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ian. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ian. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 LEI</td>

            <td data-label="ICU FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;RON</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 LEI</td>

            <td data-label="ICU FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;RON</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 LEI</td>

            <td data-label="ICU FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;RON</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 LEI</td>

            <td data-label="ICU FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(1.234.567,57&nbsp;RON)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Русский (Армения)</p>
              <p style="margin-bottom:0;">ru_AM</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 янв. 2008 г., 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 янв. 2008 г.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">AMD 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;AMD</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-AMD 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;AMD</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">AMD 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;AMD</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-AMD 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;AMD</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Русский (Литва)</p>
              <p style="margin-bottom:0;">ru_LT</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 янв. 2008 г., 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 янв. 2008 г.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Русский (Польша)</p>
              <p style="margin-bottom:0;">ru_PL</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 янв. 2008 г., 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 янв. 2008 г.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">PLN 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;PLN</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-PLN 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;PLN</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">PLN 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;PLN</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-PLN 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;PLN</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Русский (Россия)</p>
              <p style="margin-bottom:0;">ru_RU</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 янв. 2008 г., 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 янв. 2008 г.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 руб.</td>

            <td data-label="ICU FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;₽</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 руб.</td>

            <td data-label="ICU FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;₽</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 руб.</td>

            <td data-label="ICU FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;₽</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 руб.</td>

            <td data-label="ICU FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;₽</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d95382e82 ">
              <p>Serbian (Latin)
                (Serbia)<sup>1</sup></p>
              <p style="margin-bottom:0;">sh_CS</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Locale Name</td>

            <td data-label="JDK FORMAT" xml:lang="sh-cs" lang="sh-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Serbian (Latin)
              (Serbia)<sup>1</sup></td>

            <td data-label="ICU FORMAT" xml:lang="sh-cs" lang="sh-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Serbian (Latin) (Serbia)</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sh-cs" lang="sh-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008. 16.30</td>

            <td data-label="ICU FORMAT" xml:lang="sh-cs" lang="sh-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008. 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sh-cs" lang="sh-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008. 16.30.05</td>

            <td data-label="ICU FORMAT" xml:lang="sh-cs" lang="sh-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 1. 2008. 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sh-cs" lang="sh-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008. 16.30.05 GMT-8</td>

            <td data-label="ICU FORMAT" xml:lang="sh-cs" lang="sh-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008. 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sh-cs" lang="sh-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008.</td>

            <td data-label="ICU FORMAT" xml:lang="sh-cs" lang="sh-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 1. 2008.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16:30</td>

            <td data-label="ICU FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d95382e82 ">
              <p>Montenegrin
                (Montenegro)</p>
              <p style="margin-bottom:0;">sh_ME</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sh-me" lang="sh-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008. 16.30</td>

            <td data-label="ICU FORMAT" xml:lang="sh-me" lang="sh-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008. 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sh-me" lang="sh-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008. 16.30.05</td>

            <td data-label="ICU FORMAT" xml:lang="sh-me" lang="sh-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 1. 2008. 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sh-me" lang="sh-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008. 16.30.05 GMT-8</td>

            <td data-label="ICU FORMAT" xml:lang="sh-me" lang="sh-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008. 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sh-me" lang="sh-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008.</td>

            <td data-label="ICU FORMAT" xml:lang="sh-me" lang="sh-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 1. 2008.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sh-me" lang="sh-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008.</td>

            <td data-label="ICU FORMAT" xml:lang="sh-me" lang="sh-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. januar 2008.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="sh-me" lang="sh-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16.30</td>

            <td data-label="ICU FORMAT" xml:lang="sh-me" lang="sh-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e82 ">
              <p>Montenegrin (Montenegro, USD)</p>
              <p style="margin-bottom:0;">sh_ME_USD</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sh-me-usd" lang="sh-me-usd" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(¤1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="sh-me-usd" lang="sh-me-usd" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-¤1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>Slovenčina (Slovensko)</p>
              <p style="margin-bottom:0;">sk_SK</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 1. 2008 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 1. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 1. 2008 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 1. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 1. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Pondelok, 2008, januára 28</td>

            <td data-label="ICU FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. januára 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 €</td>

            <td data-label="ICU FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(1&nbsp;234&nbsp;567,57&nbsp;€)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>Slovenščina (Slovenija)</p>
              <p style="margin-bottom:0;">sl_SI</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 01. 2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. jan. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 01. 2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 01. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. jan. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,567</td>

            <td data-label="ICU FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1.234.567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;€</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-€ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(1.234.567,57&nbsp;€)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>Samoan (United States)</p>
              <p style="margin-bottom:0;">sm_US</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 4:30:05 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30:05 PM PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">USD 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-USD 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">USD 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-USD 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">($1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e82 ">
              <p>Samoan (Samoa)</p>
              <p style="margin-bottom:0;">sm_WS</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">Jan 28, 2008, 4:30:05 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1/28/2008, 4:30:05 PM PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">WST 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">WST&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-WST 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-WST&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">WST 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">WST&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-WST 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(WST&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="13" style="vertical-align:top;" headers="d95382e82 ">
              <p>Shqip (Shqipëri)</p>
              <p style="margin-bottom:0;">sq_AL</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-01-28 4.30.MD</td>

            <td data-label="ICU FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008, 4:30 e pasdites</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-01-28 4:30:05.MD</td>

            <td data-label="ICU FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 jan 2008, 4:30:05 e pasdites</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-01-28 4.30.05.MD PST</td>

            <td data-label="ICU FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008, 4:30:05 e pasdites,
              GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-01-28</td>

            <td data-label="ICU FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-01-28</td>

            <td data-label="ICU FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 jan 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-01-28</td>

            <td data-label="ICU FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 janar 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">4.30.MD</td>

            <td data-label="ICU FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">4:30 e pasdites</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,567</td>

            <td data-label="ICU FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,567</td>

            <td data-label="ICU FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Lek1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;Lekë</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-Lek1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;Lekë</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Lek1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;Lekë</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-Lek1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(1&nbsp;234&nbsp;567,57&nbsp;Lekë)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>Српски (Србија)</p>
              <p style="margin-bottom:0;">sr_RS</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008. 16.30</td>

            <td data-label="ICU FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008. 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008. 16.30.05</td>

            <td data-label="ICU FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 1. 2008. 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.1.2008. 16.30.05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.1.2008. 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008.</td>

            <td data-label="ICU FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. 1. 2008.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008.</td>

            <td data-label="ICU FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28. јануар 2008.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16.30</td>

            <td data-label="ICU FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">дин. 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;RSD</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-дин. 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;RSD</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">дин. 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;RSD</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-дин. 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(1.234.567,57&nbsp;RSD)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Svenska (Sverige)</p>
              <p style="margin-bottom:0;">sv_SE</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-jan-28 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 jan. 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-01-28 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008-01-28 16:30:05 GMT−8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-jan-28</td>

            <td data-label="ICU FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 jan. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">den 28 januari 2008</td>

            <td data-label="ICU FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 januari 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,567</td>

            <td data-label="ICU FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 kr</td>

            <td data-label="ICU FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;kr</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 kr</td>

            <td data-label="ICU FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1&nbsp;234&nbsp;567,57&nbsp;kr</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 kr</td>

            <td data-label="ICU FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;kr</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 kr</td>

            <td data-label="ICU FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">−1&nbsp;234&nbsp;567,57&nbsp;kr</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d95382e82 ">
              <p>ไทย (ไทย)</p>
              <p style="margin-bottom:0;">th_TH</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="th-th" lang="th-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/1/2551, 16:30 น.</td>

            <td data-label="ICU FORMAT" xml:lang="th-th" lang="th-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2551 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="th-th" lang="th-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 ม.ค. 2551, 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="th-th" lang="th-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 ม.ค. 2551 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="th-th" lang="th-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/1/2551, 16 นาฬิกา 30 นาที</td>

            <td data-label="ICU FORMAT" xml:lang="th-th" lang="th-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2551 16 นาฬิกา 30 นาที 05 วินาที
              GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="th-th" lang="th-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16:30 น.</td>

            <td data-label="ICU FORMAT" xml:lang="th-th" lang="th-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="th-th" lang="th-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">฿-1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="th-th" lang="th-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-฿1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="th-th" lang="th-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">฿-1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="th-th" lang="th-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(฿1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e82 ">
              <p>Türkçe (Türkiye)</p>
              <p style="margin-bottom:0;">tr_TR</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.Oca.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Oca 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.Oca.2008</td>

            <td data-label="ICU FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Oca 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 Ocak 2008 Pazartesi</td>

            <td data-label="ICU FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 Ocak 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 TL</td>

            <td data-label="ICU FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">₺1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 TL</td>

            <td data-label="ICU FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-₺1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 TL</td>

            <td data-label="ICU FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">₺1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 TL</td>

            <td data-label="ICU FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-₺1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Українська (Україна)</p>
              <p style="margin-bottom:0;">uk_UA</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 січ. 2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 січ. 2008 р., 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 січ. 2008</td>

            <td data-label="ICU FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 січ. 2008 р.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 січня 2008</td>

            <td data-label="ICU FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 січня 2008 р.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 грн.</td>

            <td data-label="ICU FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;₴</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 грн.</td>

            <td data-label="ICU FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;₴</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1&nbsp;234&nbsp;567,57 грн.</td>

            <td data-label="ICU FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1&nbsp;234&nbsp;567,57&nbsp;₴</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1&nbsp;234&nbsp;567,57 грн.</td>

            <td data-label="ICU FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1&nbsp;234&nbsp;567,57&nbsp;₴</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>Tiếng Việt (Việt Nam)</p>
              <p style="margin-bottom:0;">vi_VN</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16:30 28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30, 28/01/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16:30:05 28-01-2008</td>

            <td data-label="ICU FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30:05, 28 thg 1, 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">16:30:05 PST 28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30:05 PST, 28/01/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-01-2008</td>

            <td data-label="ICU FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 thg 1, 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">Ngày 28 tháng 1 năm 2008</td>

            <td data-label="ICU FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28 tháng 1, 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 đ</td>

            <td data-label="ICU FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;₫</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 đ</td>

            <td data-label="ICU FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;₫</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">1.234.567,57 đ</td>

            <td data-label="ICU FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">1.234.567,57&nbsp;₫</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-1.234.567,57 đ</td>

            <td data-label="ICU FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-1.234.567,57&nbsp;₫</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>中文（中国）</p>
              <p style="margin-bottom:0;">zh_CN</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-1-28 下午4:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/1/28 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-1-28 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-1-28 下午04时30分05秒</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/1/28 GMT-8 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-1-28</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/1/28</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-1-28</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">下午4:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">￥1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">¥1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-￥1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-¥1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">￥1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">¥1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-￥1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(¥1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d95382e82 ">
              <p>中文（中国，CNH）</p>
              <p style="margin-bottom:0;">zh_CN_CNH</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-cnh" lang="zh-cn-cnh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">CNH1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-cnh" lang="zh-cn-cnh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">CNH&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-cnh" lang="zh-cn-cnh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-CNH1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-cnh" lang="zh-cn-cnh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-CNH&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-cnh" lang="zh-cn-cnh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">CNH1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-cnh" lang="zh-cn-cnh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">CNH&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-cnh" lang="zh-cn-cnh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-CNH1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-cnh" lang="zh-cn-cnh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(CNH&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>中文（中国，拼音顺序）</p>
              <p style="margin-bottom:0;">zh_CN_PINYIN</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-1-28 下午4:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/1/28 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-1-28 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-1-28 下午04时30分05秒</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/1/28 GMT-8 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-1-28</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/1/28</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-1-28</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">下午4:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">￥1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">¥1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-￥1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-¥1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">￥1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">¥1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-￥1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-pinyin" lang="zh-cn-pinyin" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(¥1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d95382e82 ">
              <p>中文（中国，RMB）</p>
              <p style="margin-bottom:0;">zh_CN_RMB</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-rmb" lang="zh-cn-rmb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">RMB1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-rmb" lang="zh-cn-rmb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">RMB&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-rmb" lang="zh-cn-rmb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-RMB1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-rmb" lang="zh-cn-rmb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-RMB&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-rmb" lang="zh-cn-rmb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">RMB1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-rmb" lang="zh-cn-rmb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">RMB&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-rmb" lang="zh-cn-rmb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-RMB1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-rmb" lang="zh-cn-rmb" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(RMB&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>中文（中国，笔画顺序）</p>
              <p style="margin-bottom:0;">zh_CN_STROKE</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-1-28 下午4:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/1/28 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-1-28 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-1-28 下午04时30分05秒</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/1/28 GMT-8 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-1-28</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/1/28</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008-1-28</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">下午4:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">￥1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">¥1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-￥1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-¥1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">￥1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">¥1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-￥1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-cn-stroke" lang="zh-cn-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">(¥1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d95382e82 ">
              <p>中文（中國香港特別行政區）</p>
              <p style="margin-bottom:0;">zh_HK</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh-hk" lang="zh-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008年1月28日 下午4:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh-hk" lang="zh-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008 下午4:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh-hk" lang="zh-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008年1月28日 下午04:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="zh-hk" lang="zh-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日 下午4:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="zh-hk" lang="zh-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008年1月28日 下午04時30分05秒</td>

            <td data-label="ICU FORMAT" xml:lang="zh-hk" lang="zh-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008 下午4:30:05 [PST]</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh-hk" lang="zh-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008年1月28日</td>

            <td data-label="ICU FORMAT" xml:lang="zh-hk" lang="zh-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="zh-hk" lang="zh-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008年01月28日 星期一</td>

            <td data-label="ICU FORMAT" xml:lang="zh-hk" lang="zh-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-hk" lang="zh-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(HK$1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="zh-hk" lang="zh-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-HK$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" xml:lang="zh-hk-stroke" lang="zh-hk-stroke" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d95382e82 ">
              <p>中文
                (中國香港特別行政區，筆劃順序)</p>
              <p style="margin-bottom:0;">zh_HK_STROKE</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh-hk-stroke" lang="zh-hk-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008年1月28日 下午4:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh-hk-stroke" lang="zh-hk-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008 下午4:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh-hk-stroke" lang="zh-hk-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008年1月28日 下午04:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="zh-hk-stroke" lang="zh-hk-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日 下午4:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="zh-hk-stroke" lang="zh-hk-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008年1月28日 下午04時30分05秒</td>

            <td data-label="ICU FORMAT" xml:lang="zh-hk-stroke" lang="zh-hk-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008 下午4:30:05
              [PST]</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh-hk-stroke" lang="zh-hk-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008年1月28日</td>

            <td data-label="ICU FORMAT" xml:lang="zh-hk-stroke" lang="zh-hk-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="zh-hk-stroke" lang="zh-hk-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008年01月28日 星期一</td>

            <td data-label="ICU FORMAT" xml:lang="zh-hk-stroke" lang="zh-hk-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-hk-stroke" lang="zh-hk-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">(HK$1,234,567.57)</td>

            <td data-label="ICU FORMAT" xml:lang="zh-hk-stroke" lang="zh-hk-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-HK$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e82 ">
              <p>中文（新加坡）</p>
              <p style="margin-bottom:0;">zh_SG</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 下午 04:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008 下午4:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-一月-2008 下午 04:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日 下午4:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28/01/2008 下午 04:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">28/01/2008 GMT-8 下午4:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28-一月-2008</td>

            <td data-label="ICU FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">28 一月 2008</td>

            <td data-label="ICU FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">下午 04:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">下午4:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">S$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-S$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">S$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-S$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">($1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>中文（台灣）</p>
              <p style="margin-bottom:0;">zh_TW</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008/1/28 下午 4:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/1/28 下午4:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008/1/28 下午 04:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日 下午4:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008/1/28 下午04時30分05秒</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/1/28 下午4:30:05 [PST]</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008/1/28</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">下午 4:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">下午4:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">NT$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-NT$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">NT$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-NT$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">($1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e82 ">
              <p>中文
                (台灣，筆劃順序)</p>
              <p style="margin-bottom:0;">zh_TW_STROKE</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008/1/28 下午 4:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/1/28 下午4:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008/1/28 下午 04:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日 下午4:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008/1/28 下午04時30分05秒</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008/1/28 下午4:30:05
              [PST]</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">2008/1/28</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">2008年1月28日</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">下午 4:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">下午4:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">NT$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-NT$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">NT$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e85 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e88 ">-NT$1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh-tw-stroke" lang="zh-tw-stroke" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e91 ">($1,234,567.57)</td>

          </tr>
        </tbody>
      </table>

1 The CSD currency is only available in single currency orgs and orgs that activated multiple currencies when CSD was the corporate currency. It represents the old Serbian Dinar used in Serbia and Montenegro from 2003 to 2006. Because it’s no longer a valid ISO currency code, it can be incompatible with other systems. If your org uses this currency, we recommend moving to the current Serbian Dinar currency, RSD. The corresponding locale is Serbian (Serbia) with the sr\_RS locale code.

1 The CSD currency is only available in single currency orgs and orgs that activated multiple currencies when CSD was the corporate currency. It represents the old Serbian Dinar used in Serbia and Montenegro from 2003 to 2006. Because it’s no longer a valid ISO currency code, it can be incompatible with other systems. If your org uses this currency, we recommend moving to the current Serbian Dinar currency, RSD. The corresponding locale is Serbian (Serbia) with the sr\_RS locale code.

## Changes to Language-Only Locales

Language-only locales do not include a currency and are no longer recommended. If your users have selected a language-only locale, we recommend they switch to a Salesforce supported locale.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:28.57142857142857%">
          <col style="width:28.57142857142857%">
          <col style="width:28.57142857142857%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95382e14289">LOCALE NAME AND CODE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95382e14292">FORMAT TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95382e14295">JDK FORMAT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95382e14298">ICU FORMAT</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="13" style="vertical-align:top;" headers="d95382e14289 ">
              <p>العربية</p>
              <p style="margin-bottom:0;">ar</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008 04:30 م</td>

            <td data-label="ICU FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008 04:30:05 م</td>

            <td data-label="ICU FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008 PST 04:30:05 م</td>

            <td data-label="ICU FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">٢٨‏/١‏/٢٠٠٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">٢٨‏/٠١‏/٢٠٠٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28 يناير, 2008</td>

            <td data-label="ICU FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">٢٨ يناير ٢٠٠٨</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">04:30 م</td>

            <td data-label="ICU FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">٤:٣٠ م</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Number: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1,234,567.567</td>

            <td data-label="ICU FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">١٬٢٣٤٬٥٦٧٫٥٦٧</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1,234,567.567-</td>

            <td data-label="ICU FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">؜-١٬٢٣٤٬٥٦٧٫٥٦٧</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">١٬٢٣٤٬٥٦٧٫٥٧&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57-</td>

            <td data-label="ICU FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">؜-١٬٢٣٤٬٥٦٧٫٥٧&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">١٬٢٣٤٬٥٦٧٫٥٧&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57-</td>

            <td data-label="ICU FORMAT" xml:lang="ar" lang="ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">؜-١٬٢٣٤٬٥٦٧٫٥٧&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Български</p>
              <p style="margin-bottom:0;">bg</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008 г., 16:30 ч.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008 г., 16:30:05 ч.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008 г., 16:30:05 ч. Гринуич-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008 г.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008 г.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28 Януари 2008</td>

            <td data-label="ICU FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 януари 2008 г.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">16:30</td>

            <td data-label="ICU FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16:30 ч.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1234567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1234567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1234567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="bg" lang="bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(1234567,57&nbsp;¤)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Català</p>
              <p style="margin-bottom:0;">ca</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/1/2008 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 de gen. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/1/2008 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 de gen. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28 / de gener / 2008</td>

            <td data-label="ICU FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 de gener de 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ca" lang="ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(1.234.567,57&nbsp;XXX)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Cac</p>
              <p style="margin-bottom:0;">cac</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="cac" lang="cac" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">($1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Cak</p>
              <p style="margin-bottom:0;">cak</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="cak" lang="cak" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">($1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Čeština</p>
              <p style="margin-bottom:0;">cs</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. 1. 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. 1. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1&nbsp;234&nbsp;567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="cs" lang="cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1&nbsp;234&nbsp;567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Dansk</p>
              <p style="margin-bottom:0;">da</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-01-2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008 16.30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-01-2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. jan. 2008 16.30.05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-01-2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008 16.30.05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-01-2008</td>

            <td data-label="ICU FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-01-2008</td>

            <td data-label="ICU FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. jan. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">16:30</td>

            <td data-label="ICU FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16.30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="da" lang="da" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Deutsch</p>
              <p style="margin-bottom:0;">de</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="de" lang="de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="de" lang="de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="de" lang="de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="de" lang="de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="de" lang="de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="de" lang="de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="de" lang="de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="de" lang="de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="de" lang="de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="de" lang="de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="de" lang="de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="de" lang="de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="de" lang="de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="de" lang="de" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Ελληνικά</p>
              <p style="margin-bottom:0;">el</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/1/2008 4:30 μμ</td>

            <td data-label="ICU FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/1/2008, 4:30 μ.μ.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28 Ιαν 2008 4:30:05 μμ</td>

            <td data-label="ICU FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 Ιαν 2008, 4:30:05 μ.μ.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/1/2008 4:30:05 μμ PST</td>

            <td data-label="ICU FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/1/2008, 4:30:05 μ.μ. GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">4:30 μμ</td>

            <td data-label="ICU FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">4:30 μ.μ.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="el" lang="el" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Español</p>
              <p style="margin-bottom:0;">es</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/1/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-ene-2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 ene 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/1/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/1/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-ene-2008</td>

            <td data-label="ICU FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 ene 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">(¤1.234.567,57)</td>

            <td data-label="ICU FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">(¤1.234.567,57)</td>

            <td data-label="ICU FORMAT" xml:lang="es" lang="es" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Eesti</p>
              <p style="margin-bottom:0;">et</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. jaan 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008 16:30:05 GMT −8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. jaan 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">esmaspäev, 28. jaanuar 2008. a</td>

            <td data-label="ICU FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. jaanuar 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-1&nbsp;234&nbsp;567,567</td>

            <td data-label="ICU FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="et" lang="et" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(1&nbsp;234&nbsp;567,57&nbsp;¤)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Suomi</p>
              <p style="margin-bottom:0;">fi</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008 16.30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008 klo 16.30.05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 klo 16.30.05</td>

            <td data-label="ICU FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008 16.30.05 UTC-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">16:30</td>

            <td data-label="ICU FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16.30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-1&nbsp;234&nbsp;567,567</td>

            <td data-label="ICU FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1&nbsp;234&nbsp;567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="fi" lang="fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1&nbsp;234&nbsp;567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Français</p>
              <p style="margin-bottom:0;">fr</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28 janv. 2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 janv. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008 16:30:05 UTC−8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Number: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1&nbsp;234&nbsp;567,567</td>

            <td data-label="ICU FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1 234 567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-1&nbsp;234&nbsp;567,567</td>

            <td data-label="ICU FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1 234 567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1&nbsp;234&nbsp;567,57 ¤</td>

            <td data-label="ICU FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1 234 567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-1&nbsp;234&nbsp;567,57 ¤</td>

            <td data-label="ICU FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1 234 567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1&nbsp;234&nbsp;567,57 ¤</td>

            <td data-label="ICU FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1 234 567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-1&nbsp;234&nbsp;567,57 ¤</td>

            <td data-label="ICU FORMAT" xml:lang="fr" lang="fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(1 234 567,57&nbsp;¤)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Gaeilge</p>
              <p style="margin-bottom:0;">ga</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008/01/28 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008 Ean 28 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 Ean 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008/01/28 16:30:05 ACAC</td>

            <td data-label="ICU FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008 16:30:05 ACAC</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008/01/28</td>

            <td data-label="ICU FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008 Ean 28</td>

            <td data-label="ICU FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 Ean 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008 Eanáir 28</td>

            <td data-label="ICU FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 Eanáir 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-XXX&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ga" lang="ga" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(XXX&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Hmong</p>
              <p style="margin-bottom:0;">hmn</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="hmn" lang="hmn" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">($1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Hrvatski</p>
              <p style="margin-bottom:0;">hr</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.01.28 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. 01. 2008. 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.01.28 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. sij 2008. 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.01.28 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. 01. 2008. 16:30:05 GMT -8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.01.28</td>

            <td data-label="ICU FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. 01. 2008.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.01.28</td>

            <td data-label="ICU FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. sij 2008.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008. siječnja 28</td>

            <td data-label="ICU FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. siječnja 2008.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-1.234.567,567</td>

            <td data-label="ICU FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1.234.567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1.234.567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hr" lang="hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1.234.567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Haitian Creole</p>
              <p style="margin-bottom:0;">ht</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ht" lang="ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">($1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Magyar</p>
              <p style="margin-bottom:0;">hu</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.01.28. 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008. 01. 28. 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.01.28. 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008. jan. 28. 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.01.28. 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008. 01. 28. 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.01.28.</td>

            <td data-label="ICU FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008. 01. 28.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.01.28.</td>

            <td data-label="ICU FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008. jan. 28.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="hu" lang="hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Indonesia</p>
              <p style="margin-bottom:0;">in</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008/01/28 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008 16.30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008 Jan 28 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 Jan 2008 16.30.05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008/01/28 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008 16.30.05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008/01/28</td>

            <td data-label="ICU FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008 Jan 28</td>

            <td data-label="ICU FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 Jan 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008 Januari 28</td>

            <td data-label="ICU FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 Januari 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">16:30</td>

            <td data-label="ICU FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16.30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-XXX&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="in" lang="in" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-XXX&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Íslenska</p>
              <p style="margin-bottom:0;">is</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. jan. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. jan. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="is" lang="is" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Italiano</p>
              <p style="margin-bottom:0;">it</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008 16.30</td>

            <td data-label="ICU FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-gen-2008 16.30.05</td>

            <td data-label="ICU FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 gen 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008 16.30.05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-gen-2008</td>

            <td data-label="ICU FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 gen 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">16.30</td>

            <td data-label="ICU FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="it" lang="it" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d95382e14289 ">
              <p>עברית</p>
              <p style="margin-bottom:0;">iw</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">16:30 28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">16:30:05 28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 בינו׳ 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">16:30:05 PST 28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008, 16:30:05 GMT-8‎</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 בינו׳ 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28 ינואר 2008</td>

            <td data-label="ICU FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 בינואר 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-1,234,567.567</td>

            <td data-label="ICU FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">‎-1,234,567.567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">‏1,234,567.57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">‏‎-1,234,567.57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1,234,567.57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="iw" lang="iw" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">‎-1,234,567.57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d95382e14289 ">
              <p>日本語</p>
              <p style="margin-bottom:0;">ja</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ja" lang="ja" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008/01/28 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="ja" lang="ja" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008/01/28 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ja" lang="ja" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008/01/28</td>

            <td data-label="ICU FORMAT" xml:lang="ja" lang="ja" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008年1月28日</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ja" lang="ja" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ja" lang="ja" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ja" lang="ja" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ja" lang="ja" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-XXX&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ja" lang="ja" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ja" lang="ja" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ja" lang="ja" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ja" lang="ja" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(XXX&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e14289 ">
              <p>한국어</p>
              <p style="margin-bottom:0;">ko</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008. 1. 28 오후 4:30</td>

            <td data-label="ICU FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008. 1. 28. 오후 4:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008. 1. 28 오후 4:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008. 1. 28. 오후 4:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008. 1. 28 오후 4시 30분 05초</td>

            <td data-label="ICU FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008. 1. 28. 오후 4시 30분 5초 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008. 1. 28</td>

            <td data-label="ICU FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008. 1. 28.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008. 1. 28</td>

            <td data-label="ICU FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008. 1. 28.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008년 1월 28일 (월)</td>

            <td data-label="ICU FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008년 1월 28일</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">¤1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-¤1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">¤1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ko" lang="ko" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(¤1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Lietuvių</p>
              <p style="margin-bottom:0;">lt</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.1.28 16.30</td>

            <td data-label="ICU FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008-01-28 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-01-28 16.30.05</td>

            <td data-label="ICU FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008-01-28 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.1.28 16.30.05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008-01-28 16:30:05 GMT−8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.1.28</td>

            <td data-label="ICU FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008-01-28</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">Pirmadienis, 2008, sausio 28</td>

            <td data-label="ICU FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008 m. sausio 28 d.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">16.30</td>

            <td data-label="ICU FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-1&nbsp;234&nbsp;567,567</td>

            <td data-label="ICU FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="lt" lang="lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Latviešu</p>
              <p style="margin-bottom:0;">lv</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.28.1 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.28.1 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008. gada 28. janv. 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.28.1 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.28.1</td>

            <td data-label="ICU FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008.28.1</td>

            <td data-label="ICU FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008. gada 28. janv.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">pirmdiena, 2008, 28 janvāris</td>

            <td data-label="ICU FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008. gada 28. janvāris</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="lv" lang="lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Македонски</p>
              <p style="margin-bottom:0;">mk</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008, во 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30:</td>

            <td data-label="ICU FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008, во 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008, во 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28, јануари 2008</td>

            <td data-label="ICU FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 јануари 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="mk" lang="mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Melayu</p>
              <p style="margin-bottom:0;">ms</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008/01/28 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008, 4:30 PTG</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008 Jan 28 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 Jan 2008, 4:30:05 PTG</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008/01/28 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008, 4:30:05 PTG GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008/01/28</td>

            <td data-label="ICU FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008 Jan 28</td>

            <td data-label="ICU FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 Jan 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008 Januari 28</td>

            <td data-label="ICU FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 Januari 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">16:30</td>

            <td data-label="ICU FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">4:30 PTG</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">¤1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-¤1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">¤1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="ms" lang="ms" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(¤1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Malti</p>
              <p style="margin-bottom:0;">mt</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="mt" lang="mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/01/2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="mt" lang="mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="mt" lang="mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="mt" lang="mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">¤1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="mt" lang="mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="mt" lang="mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-¤1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="mt" lang="mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="mt" lang="mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">¤1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="mt" lang="mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="mt" lang="mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-¤1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Nederlands</p>
              <p style="margin-bottom:0;">nl</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-1-2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28-01-2008 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-jan-2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 jan. 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-1-2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28-01-2008 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-1-2008</td>

            <td data-label="ICU FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28-01-2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-jan-2008</td>

            <td data-label="ICU FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 jan. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;-1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="nl" lang="nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(XXX&nbsp;1.234.567,57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Norsk</p>
              <p style="margin-bottom:0;">no</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.jan.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. jan. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.jan.2008</td>

            <td data-label="ICU FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. jan. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-1&nbsp;234&nbsp;567,567</td>

            <td data-label="ICU FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;1&nbsp;234&nbsp;567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;−1&nbsp;234&nbsp;567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;1&nbsp;234&nbsp;567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="no" lang="no" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(XXX&nbsp;1&nbsp;234&nbsp;567,57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Polski</p>
              <p style="margin-bottom:0;">pl</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-01-28 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-01-28 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 sty 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-01-28 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-01-28</td>

            <td data-label="ICU FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-01-28</td>

            <td data-label="ICU FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 sty 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="pl" lang="pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(1&nbsp;234&nbsp;567,57&nbsp;¤)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Português</p>
              <p style="margin-bottom:0;">pt</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-01-2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/jan/2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 de jan. de 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-01-2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-01-2008</td>

            <td data-label="ICU FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/01/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/jan/2008</td>

            <td data-label="ICU FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 de jan. de 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28 de Janeiro de 2008</td>

            <td data-label="ICU FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 de janeiro de 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">¤&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-¤&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">¤&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="pt" lang="pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-¤&nbsp;1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Kʼicheʼ</p>
              <p style="margin-bottom:0;">quc</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1/28/2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">Jan 28, 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1/28/2008, 16:30:05 PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="quc" lang="quc" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">($1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Română</p>
              <p style="margin-bottom:0;">ro</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 ian. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 ian. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ro" lang="ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(1.234.567,57&nbsp;¤)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Русский</p>
              <p style="margin-bottom:0;">ru</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 янв. 2008 г., 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008</td>

            <td data-label="ICU FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 янв. 2008 г.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;XXXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1&nbsp;234&nbsp;567,57&nbsp;XXXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;XXXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="ru" lang="ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1&nbsp;234&nbsp;567,57&nbsp;XXXX</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Serbian (Latin)</p>
              <p style="margin-bottom:0;">sh</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sh" lang="sh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008. 16.30</td>

            <td data-label="ICU FORMAT" xml:lang="sh" lang="sh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008. 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sh" lang="sh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008. 16.30.05</td>

            <td data-label="ICU FORMAT" xml:lang="sh" lang="sh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. 1. 2008. 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sh" lang="sh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008. 16.30.05 GMT-8</td>

            <td data-label="ICU FORMAT" xml:lang="sh" lang="sh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008. 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sh" lang="sh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008.</td>

            <td data-label="ICU FORMAT" xml:lang="sh" lang="sh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. 1. 2008.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="sh" lang="sh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">16.30</td>

            <td data-label="ICU FORMAT" xml:lang="sh" lang="sh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Slovenčina</p>
              <p style="margin-bottom:0;">sk</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. 1. 2008 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. 1. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. 1. 2008 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. 1. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. 1. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">Pondelok, 2008, januára 28</td>

            <td data-label="ICU FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. januára 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1&nbsp;234&nbsp;567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sk" lang="sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(1&nbsp;234&nbsp;567,57&nbsp;XXX)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Slovenščina</p>
              <p style="margin-bottom:0;">sl</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. 01. 2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. jan. 2008, 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. 01. 2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. 01. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.1.2008</td>

            <td data-label="ICU FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28. jan. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-1.234.567,567</td>

            <td data-label="ICU FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1.234.567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sl" lang="sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(1.234.567,57&nbsp;¤)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Samoan</p>
              <p style="margin-bottom:0;">sm</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sm" lang="sm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1/28/2008 4:30 PM</td>

            <td data-label="ICU FORMAT" xml:lang="sm" lang="sm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1/28/2008, 4:30 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sm" lang="sm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">Jan 28, 2008 4:30:05 PM</td>

            <td data-label="ICU FORMAT" xml:lang="sm" lang="sm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">Jan 28, 2008, 4:30:05 PM</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sm" lang="sm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1/28/2008 4:30:05 PM PST</td>

            <td data-label="ICU FORMAT" xml:lang="sm" lang="sm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1/28/2008, 4:30:05 PM PST</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sm" lang="sm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="sm" lang="sm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sm" lang="sm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="sm" lang="sm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sm" lang="sm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="sm" lang="sm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">$1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sm" lang="sm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="sm" lang="sm" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">($1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="13" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Shqip</p>
              <p style="margin-bottom:0;">sq</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-01-28 4.30.MD</td>

            <td data-label="ICU FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008, 4:30 e pasdites</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-01-28 4:30:05.MD</td>

            <td data-label="ICU FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 jan 2008, 4:30:05 e pasdites</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-01-28 4.30.05.MD PST</td>

            <td data-label="ICU FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008, 4:30:05 e pasdites, GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-01-28</td>

            <td data-label="ICU FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.1.2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-01-28</td>

            <td data-label="ICU FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 jan 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-01-28</td>

            <td data-label="ICU FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 janar 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">4.30.MD</td>

            <td data-label="ICU FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">4:30 e pasdites</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Number: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1.234.567,567</td>

            <td data-label="ICU FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-1.234.567,567</td>

            <td data-label="ICU FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sq" lang="sq" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(1&nbsp;234&nbsp;567,57&nbsp;¤)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Svenska</p>
              <p style="margin-bottom:0;">sv</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-jan-28 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 jan. 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-01-28 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008-01-28 16:30:05 GMT−8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-jan-28</td>

            <td data-label="ICU FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 jan. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">den 28 januari 2008</td>

            <td data-label="ICU FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 januari 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Number: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-1&nbsp;234&nbsp;567,567</td>

            <td data-label="ICU FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1&nbsp;234&nbsp;567,567</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="sv" lang="sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">−1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e14289 ">
              <p>ไทย</p>
              <p style="margin-bottom:0;">th</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/1/2008, 16:30 น.</td>

            <td data-label="ICU FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/1/2008 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28 ม.ค. 2008, 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 ม.ค. 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28/1/2008, 16 นาฬิกา 30 นาที</td>

            <td data-label="ICU FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28/1/2008 16 นาฬิกา 30 นาที 05 วินาที GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28 มกราคม 2008</td>

            <td data-label="ICU FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 มกราคม ค.ศ. 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">16:30 น.</td>

            <td data-label="ICU FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-XXX&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="th" lang="th" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(XXX&nbsp;1,234,567.57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Türkçe</p>
              <p style="margin-bottom:0;">tr</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.Oca.2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 Oca 2008 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.Oca.2008</td>

            <td data-label="ICU FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 Oca 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28 Ocak 2008 Pazartesi</td>

            <td data-label="ICU FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 Ocak 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1.234.567,57 ¤</td>

            <td data-label="ICU FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">¤1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-1.234.567,57 ¤</td>

            <td data-label="ICU FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-¤1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">1.234.567,57 ¤</td>

            <td data-label="ICU FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">¤1.234.567,57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-1.234.567,57 ¤</td>

            <td data-label="ICU FORMAT" xml:lang="tr" lang="tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(¤1.234.567,57)</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Українська</p>
              <p style="margin-bottom:0;">uk</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30</td>

            <td data-label="ICU FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008, 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28 січ. 2008 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 січ. 2008 р., 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28.01.2008 16:30:05 PST</td>

            <td data-label="ICU FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28.01.2008, 16:30:05 GMT-8</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28 січ. 2008</td>

            <td data-label="ICU FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 січ. 2008 р.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28 січня 2008</td>

            <td data-label="ICU FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 січня 2008 р.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1&nbsp;234&nbsp;567,57</td>

            <td data-label="ICU FORMAT" xml:lang="uk" lang="uk" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1&nbsp;234&nbsp;567,57&nbsp;¤</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d95382e14289 ">
              <p>Tiếng Việt</p>
              <p style="margin-bottom:0;">vi</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">16:30 28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16:30, 28/01/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">16:30:05 28-01-2008</td>

            <td data-label="ICU FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16:30:05, 28 thg 1, 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">16:30:05 PST 28/01/2008</td>

            <td data-label="ICU FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16:30:05 PST, 28/01/2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">28-01-2008</td>

            <td data-label="ICU FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 thg 1, 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Long</td>

            <td data-label="JDK FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">Ngày 28 tháng 1 năm 2008</td>

            <td data-label="ICU FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">28 tháng 1, 2008</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">1.234.567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1.234.567,57</td>

            <td data-label="ICU FORMAT" xml:lang="vi" lang="vi" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-1.234.567,57&nbsp;XXX</td>

          </tr>
          <tr class="">
            <td data-label="LOCALE NAME AND CODE" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d95382e14289 ">
              <p>中文</p>
              <p style="margin-bottom:0;">zh</p>
            </td>

            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-1-28 下午4:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008/1/28 16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-1-28 16:30:05</td>

            <td data-label="ICU FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008年1月28日 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date Time: Long</td>

            <td data-label="JDK FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-1-28 下午04时30分05秒</td>

            <td data-label="ICU FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008/1/28 GMT-8 16:30:05</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Short</td>

            <td data-label="JDK FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-1-28</td>

            <td data-label="ICU FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008/1/28</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Date: Medium</td>

            <td data-label="JDK FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">2008-1-28</td>

            <td data-label="ICU FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">2008年1月28日</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Time</td>

            <td data-label="JDK FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">下午4:30</td>

            <td data-label="ICU FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">16:30</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">-XXX&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Positive</td>

            <td data-label="JDK FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">XXX&nbsp;1,234,567.57</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14292 ">Accounting Currency: Negative</td>

            <td data-label="JDK FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14295 ">-¤ 1,234,567.57</td>

            <td data-label="ICU FORMAT" xml:lang="zh" lang="zh" class="slds-cell-wrap" style="vertical-align:top;" headers="d95382e14298 ">(XXX&nbsp;1,234,567.57)</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Adopt the ICU Locale Formats](https://help.salesforce.com/s/articleView?id=xcloud.icu_migration_how.htm&release=264.0.0&type=5 "The ICU locale format release update is available for all orgs. Review the high-level process to successfully migrate to the new International Components for Unicode (ICU) locale formats. Some of the formats differ from the ones provided by Oracle’s Java Development Kit (JDK). Understand how to determine the impact of changes on your org, and learn about the updates required to support the new formats.")
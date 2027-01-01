---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c42ce802a5847c1376d67c02867eda909b5b75149e8f2e184780fd993e60fc3d
title: Supported Date and Time Formats (ICU)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_supported_date_time_format.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_date_time_format.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a78eb3c7337d32a5d9928179fd40f9374691615a93b853f2189cf6783b631865
description: The start day of the week and the International Components for Unicode (ICU) date and time formats for each Salesforce supported locale.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Supported Date and Time Formats (ICU)

The start day of the week and the International Components for Unicode (ICU) date and time formats for each Salesforce supported locale.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Database.com</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

We use three variations of date and time formats across the Salesforce application: short, medium, and long. All three formats are listed for each locale by length, with the short format listed first. For unauthenticated guest users, date and time formats on Salesforce Sites are based on the user’s browser settings instead of the user's personal locale.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note In some cases, the time zone GMT offset value displays differently for a locale than the time format listed in the table.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The user’s Language setting determines the language of the AM/PM designator in date/time fields. For example, if the user’s language is English, times in the Chinese (Singapore) locale display with English AM/PM designators.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note We recommend viewing this information in Salesforce Help. Not all characters appear correctly in PDFs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Number, date, and currency formats can differ in browsers based on the browser implementation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Some locales, such as es\_CO, use non-breaking spaces in date and time formats. When you use the API to enter dates and times into an ICU-formatted org, insert a non-breaking space between "p." and "m."

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:28.57142857142857%">
        <col style="width:28.57142857142857%">
        <col style="width:14.285714285714285%">
        <col style="width:28.57142857142857%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138946e111">LOCALE NAME AND CODE</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138946e114">DATE AND TIME FORMATS</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138946e117">TIME FORMAT</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138946e120">WEEK</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="af-za" lang="af-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Afrikaans (Suid-Afrika)</p>
            <p style="margin-bottom:0;">af_ZA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="af-za" lang="af-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008-01-28 16:30</p>
            <p>28 Jan. 2008 16:30:05</p>
            <p style="margin-bottom:0;">2008-01-28 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="af-za" lang="af-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="am-et" lang="am-et" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>አማርኛ (ኢትዮጵያ)</p>
            <p style="margin-bottom:0;">am_ET</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="am-et" lang="am-et" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 4:30 ከሰዓት</p>
            <p>28 ጃንዩ 2008 4:30:05 ከሰዓት</p>
            <p style="margin-bottom:0;">28/01/2008 4:30:05 ከሰዓት ጂ ኤም ቲ-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="am-et" lang="am-et" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 ከሰዓት</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-ae" lang="ar-ae" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (الإمارات العربية المتحدة)</p>
            <p style="margin-bottom:0;">ar_AE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-ae" lang="ar-ae" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</p>
            <p>٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</p>
            <p style="margin-bottom:0;">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-ae" lang="ar-ae" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">٤:٣٠ م</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Saturday – Friday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-bh" lang="ar-bh" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (البحرين)</p>
            <p style="margin-bottom:0;">ar_BH</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-bh" lang="ar-bh" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</p>
            <p>٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</p>
            <p style="margin-bottom:0;">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-bh" lang="ar-bh" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">٤:٣٠ م</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Saturday – Friday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-dz" lang="ar-dz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (الجزائر)</p>
            <p style="margin-bottom:0;">ar_DZ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-dz" lang="ar-dz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28‏/1‏/2008, 4:30 م</p>
            <p>28‏/01‏/2008, 4:30:05 م</p>
            <p style="margin-bottom:0;">28‏/1‏/2008, 4:30:05 م غرينتش-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-dz" lang="ar-dz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 م</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Saturday – Friday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-eg" lang="ar-eg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (مصر)</p>
            <p style="margin-bottom:0;">ar_EG</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-eg" lang="ar-eg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</p>
            <p>٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</p>
            <p style="margin-bottom:0;">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-eg" lang="ar-eg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">٤:٣٠ م</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Saturday – Friday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-iq" lang="ar-iq" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (العراق)</p>
            <p style="margin-bottom:0;">ar_IQ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-iq" lang="ar-iq" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</p>
            <p>٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</p>
            <p style="margin-bottom:0;">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-iq" lang="ar-iq" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">٤:٣٠ م</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Saturday – Friday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (الأردن)</p>
            <p style="margin-bottom:0;">ar_JO</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</p>
            <p>٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</p>
            <p style="margin-bottom:0;">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-jo" lang="ar-jo" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">٤:٣٠ م</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Saturday – Friday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-kw" lang="ar-kw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (الكويت)</p>
            <p style="margin-bottom:0;">ar_KW</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-kw" lang="ar-kw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</p>
            <p>٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</p>
            <p style="margin-bottom:0;">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-kw" lang="ar-kw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">٤:٣٠ م</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Saturday – Friday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (لبنان)</p>
            <p style="margin-bottom:0;">ar_LB</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</p>
            <p>٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</p>
            <p style="margin-bottom:0;">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-lb" lang="ar-lb" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">٤:٣٠ م</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-ly" lang="ar-ly" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (ليبيا)</p>
            <p style="margin-bottom:0;">ar_LY</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-ly" lang="ar-ly" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28‏/1‏/2008, 4:30 م</p>
            <p>28‏/01‏/2008, 4:30:05 م</p>
            <p style="margin-bottom:0;">28‏/1‏/2008, 4:30:05 م غرينتش-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-ly" lang="ar-ly" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 م</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Saturday – Friday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-ma" lang="ar-ma" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (المغرب)</p>
            <p style="margin-bottom:0;">ar_MA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-ma" lang="ar-ma" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28‏/1‏/2008, 16:30</p>
            <p>28‏/01‏/2008, 16:30:05</p>
            <p style="margin-bottom:0;">28‏/1‏/2008, 16:30:05 غرينتش-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-ma" lang="ar-ma" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-om" lang="ar-om" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (عُمان)</p>
            <p style="margin-bottom:0;">ar_OM</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-om" lang="ar-om" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</p>
            <p>٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</p>
            <p style="margin-bottom:0;">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-om" lang="ar-om" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">٤:٣٠ م</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Saturday – Friday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-qa" lang="ar-qa" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (قطر)</p>
            <p style="margin-bottom:0;">ar_QA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-qa" lang="ar-qa" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</p>
            <p>٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</p>
            <p style="margin-bottom:0;">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-qa" lang="ar-qa" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">٤:٣٠ م</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Saturday – Friday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (المملكة العربية السعودية)</p>
            <p style="margin-bottom:0;">ar_SA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</p>
            <p>٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</p>
            <p style="margin-bottom:0;">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-sa" lang="ar-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">٤:٣٠ م</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-sd" lang="ar-sd" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (السودان)</p>
            <p style="margin-bottom:0;">ar_SD</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-sd" lang="ar-sd" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</p>
            <p>٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</p>
            <p style="margin-bottom:0;">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-sd" lang="ar-sd" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">٤:٣٠ م</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Saturday – Friday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-tn" lang="ar-tn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (تونس)</p>
            <p style="margin-bottom:0;">ar_TN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-tn" lang="ar-tn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28‏/1‏/2008, 4:30 م</p>
            <p>28‏/01‏/2008, 4:30:05 م</p>
            <p style="margin-bottom:0;">28‏/1‏/2008, 4:30:05 م غرينتش-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-tn" lang="ar-tn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 م</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ar-ye" lang="ar-ye" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>العربية (اليمن)</p>
            <p style="margin-bottom:0;">ar_YE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ar-ye" lang="ar-ye" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>٢٨‏/١‏/٢٠٠٨, ٤:٣٠ م</p>
            <p>٢٨‏/٠١‏/٢٠٠٨, ٤:٣٠:٠٥ م</p>
            <p style="margin-bottom:0;">٢٨‏/١‏/٢٠٠٨, ٤:٣٠:٠٥ م غرينتش-٨</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ar-ye" lang="ar-ye" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">٤:٣٠ م</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="az-az" lang="az-az" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Azerbaijani (Azerbaijan)</p>
            <p style="margin-bottom:0;">az_AZ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="az-az" lang="az-az" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008 16:30</p>
            <p>28 Jan 2008 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="az-az" lang="az-az" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Belarusian (Belarus)</p>
            <p style="margin-bottom:0;">be_BY</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 Jan 2008 г., 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="be-by" lang="be-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Български (България)</p>
            <p style="margin-bottom:0;">bg_BG</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008 г., 16:30 ч.</p>
            <p>28.01.2008 г., 16:30:05 ч.</p>
            <p style="margin-bottom:0;">28.01.2008 г., 16:30:05 ч. Гринуич-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="bg-bg" lang="bg-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30 ч.</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="bn-bd" lang="bn-bd" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>বাংলা (বাংলাদেশ)</p>
            <p style="margin-bottom:0;">bn_BD</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="bn-bd" lang="bn-bd" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>২৮/১/২০০৮ ৪:৩০ PM</p>
            <p>২৮ জানু, ২০০৮ ৪:৩০:০৫ PM</p>
            <p style="margin-bottom:0;">২৮/১/২০০৮ ৪:৩০:০৫ PM GMT -৮</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="bn-bd" lang="bn-bd" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">৪:৩০ PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="bn-in" lang="bn-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>বাংলা (ভারত)</p>
            <p style="margin-bottom:0;">bn_IN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="bn-in" lang="bn-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>২৮/১/২০০৮ ৪:৩০ PM</p>
            <p>২৮ জানু, ২০০৮ ৪:৩০:০৫ PM</p>
            <p style="margin-bottom:0;">২৮/১/২০০৮ ৪:৩০:০৫ PM GMT -৮</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="bn-in" lang="bn-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">৪:৩০ PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="bs-ba" lang="bs-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Bosanski (Bosna i Hercegovina)</p>
            <p style="margin-bottom:0;">bs_BA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="bs-ba" lang="bs-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28. 1. 2008. 16:30</p>
            <p>28. jan 2008. 16:30:05</p>
            <p style="margin-bottom:0;">28. 1. 2008. 16:30:05 GMT -8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="bs-ba" lang="bs-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Català (Espanya)</p>
            <p style="margin-bottom:0;">ca_ES</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008 16:30</p>
            <p>28 de gen. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ca-es" lang="ca-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Čeština (Česko)</p>
            <p style="margin-bottom:0;">cs_CZ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008 16:30</p>
            <p>28. 1. 2008 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="cs-cz" lang="cs-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="cy-gb" lang="cy-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Cymraeg (Y Deyrnas Unedig)</p>
            <p style="margin-bottom:0;">cy_GB</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="cy-gb" lang="cy-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 Ion 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="cy-gb" lang="cy-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Dansk (Danmark)</p>
            <p style="margin-bottom:0;">da_DK</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008 16.30</p>
            <p>28. jan. 2008 16.30.05</p>
            <p style="margin-bottom:0;">28.01.2008 16.30.05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="da-dk" lang="da-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16.30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Deutsch (Österreich)</p>
            <p style="margin-bottom:0;">de_AT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28.01.2008, 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="de-at" lang="de-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="de-be" lang="de-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Deutsch (Belgien)</p>
            <p style="margin-bottom:0;">de_BE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="de-be" lang="de-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28.01.2008, 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="de-be" lang="de-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Deutsch (Schweiz)</p>
            <p style="margin-bottom:0;">de_CH</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28.01.2008, 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="de-ch" lang="de-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Deutsch (Deutschland)</p>
            <p style="margin-bottom:0;">de_DE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28.01.2008, 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="de-de" lang="de-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="de-li" lang="de-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Deutsch (Liechtenstein)</p>
            <p style="margin-bottom:0;">de_LI</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="de-li" lang="de-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28.01.2008, 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="de-li" lang="de-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Deutsch (Luxemburg)</p>
            <p style="margin-bottom:0;">de_LU</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28.01.2008, 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="de-lu" lang="de-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="dz-bt" lang="dz-bt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Dzongkha (Bhutan)</p>
            <p style="margin-bottom:0;">dz_BT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="dz-bt" lang="dz-bt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>༢༠༠༨-༠༡-༢༨ ཆུ་ཚོད་ ༤ སྐར་མ་ ༣༠ PM</p>
            <p>སྤྱི་ལོ་༢༠༠༨ ཟླ་Jan ཚེས་༢༨ ཆུ་ཚོད་༤:༣༠:༠༥ PM</p>
            <p style="margin-bottom:0;">༢༠༠༨-༠༡-༢༨ ཆུ་ཚོད་ ༤ སྐར་མ་ ༣༠:༠༥ PM ཇི་ཨེམ་ཏི་-༨</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="dz-bt" lang="dz-bt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">ཆུ་ཚོད་ ༤ སྐར་མ་ ༣༠ PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Ελληνικά (Κύπρος)</p>
            <p style="margin-bottom:0;">el_CY</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 4:30 μ.μ.</p>
            <p>28 Ιαν 2008, 4:30:05 μ.μ.</p>
            <p style="margin-bottom:0;">28/1/2008, 4:30:05 μ.μ. GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="el-cy" lang="el-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 μ.μ.</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Ελληνικά (Ελλάδα)</p>
            <p style="margin-bottom:0;">el_GR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 4:30 μ.μ.</p>
            <p>28 Ιαν 2008, 4:30:05 μ.μ.</p>
            <p style="margin-bottom:0;">28/1/2008, 4:30:05 μ.μ. GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="el-gr" lang="el-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 μ.μ.</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-ad" lang="en-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Andorra)</p>
            <p style="margin-bottom:0;">en_AD</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-ad" lang="en-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-ad" lang="en-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-ae" lang="en-ae" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (United Arab Emirates)</p>
            <p style="margin-bottom:0;">en_AE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-ae" lang="en-ae" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 PM</p>
            <p>28 Jan 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 PM GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-ae" lang="en-ae" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Saturday – Friday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-ag" lang="en-ag" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Antigua &amp; Barbuda)</p>
            <p style="margin-bottom:0;">en_AG</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-ag" lang="en-ag" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-ag" lang="en-ag" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Albania)</p>
            <p style="margin-bottom:0;">en_AL</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 4:30 PM</p>
            <p>Jan 28, 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">1/28/2008, 4:30:05 PM PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-al" lang="en-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-at" lang="en-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Austria)</p>
            <p style="margin-bottom:0;">en_AT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-at" lang="en-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-at" lang="en-at" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Australia)</p>
            <p style="margin-bottom:0;">en_AU</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/1/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-au" lang="en-au" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Bosnia &amp; Herzegovina)</p>
            <p style="margin-bottom:0;">en_BA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-ba" lang="en-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-bb" lang="en-bb" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Barbados)</p>
            <p style="margin-bottom:0;">en_BB</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-bb" lang="en-bb" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-bb" lang="en-bb" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-be" lang="en-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Belgium)</p>
            <p style="margin-bottom:0;">en_BE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-be" lang="en-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-be" lang="en-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-bg" lang="en-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Bulgaria)</p>
            <p style="margin-bottom:0;">en_BG</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-bg" lang="en-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-bg" lang="en-bg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-bm" lang="en-bm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Bermuda)</p>
            <p style="margin-bottom:0;">en_BM</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-bm" lang="en-bm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-bm" lang="en-bm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-br" lang="en-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Brazil)</p>
            <p style="margin-bottom:0;">en_BR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-br" lang="en-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-br" lang="en-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-bs" lang="en-bs" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Bahamas)</p>
            <p style="margin-bottom:0;">en_BS</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-bs" lang="en-bs" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-bs" lang="en-bs" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-bw" lang="en-bw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Botswana)</p>
            <p style="margin-bottom:0;">en_BW</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-bw" lang="en-bw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-bw" lang="en-bw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-bz" lang="en-bz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Belize)</p>
            <p style="margin-bottom:0;">en_BZ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-bz" lang="en-bz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28-Jan-2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-bz" lang="en-bz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Canada)</p>
            <p style="margin-bottom:0;">en_CA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008-01-28, 4:30 p.m.</p>
            <p>Jan 28, 2008, 4:30:05 p.m.</p>
            <p style="margin-bottom:0;">2008-01-28, 4:30:05 p.m. PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-ca" lang="en-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 p.m.</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-ch" lang="en-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Switzerland)</p>
            <p style="margin-bottom:0;">en_CH</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-ch" lang="en-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-ch" lang="en-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-cm" lang="en-cm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Cameroon)</p>
            <p style="margin-bottom:0;">en_CM</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-cm" lang="en-cm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-cm" lang="en-cm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-cy" lang="en-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Cyprus)</p>
            <p style="margin-bottom:0;">en_CY</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-cy" lang="en-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-cy" lang="en-cy" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Czechia)</p>
            <p style="margin-bottom:0;">en_CZ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-cz" lang="en-cz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-de" lang="en-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Germany)</p>
            <p style="margin-bottom:0;">en_DE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-de" lang="en-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-de" lang="en-de" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-dk" lang="en-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Denmark)</p>
            <p style="margin-bottom:0;">en_DK</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-dk" lang="en-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16.30</p>
            <p>28 Jan 2008, 16.30.05</p>
            <p style="margin-bottom:0;">28/01/2008, 16.30.05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-dk" lang="en-dk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16.30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-dm" lang="en-dm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Dominica)</p>
            <p style="margin-bottom:0;">en_DM</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-dm" lang="en-dm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-dm" lang="en-dm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-ee" lang="en-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Estonia)</p>
            <p style="margin-bottom:0;">en_EE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-ee" lang="en-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-ee" lang="en-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-er" lang="en-er" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Eritrea)</p>
            <p style="margin-bottom:0;">en_ER</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-er" lang="en-er" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-er" lang="en-er" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-es" lang="en-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Spain)</p>
            <p style="margin-bottom:0;">en_ES</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-es" lang="en-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-es" lang="en-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-fi" lang="en-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Finland)</p>
            <p style="margin-bottom:0;">en_FI</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-fi" lang="en-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16.30</p>
            <p>28 Jan 2008, 16.30.05</p>
            <p style="margin-bottom:0;">28/01/2008, 16.30.05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-fi" lang="en-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16.30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-fj" lang="en-fj" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Fiji)</p>
            <p style="margin-bottom:0;">en_FJ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-fj" lang="en-fj" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-fj" lang="en-fj" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-fk" lang="en-fk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Falkland Islands)</p>
            <p style="margin-bottom:0;">en_FK</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-fk" lang="en-fk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-fk" lang="en-fk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-fr" lang="en-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (France)</p>
            <p style="margin-bottom:0;">en_FR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-fr" lang="en-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-fr" lang="en-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-gb" lang="en-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (United Kingdom)</p>
            <p style="margin-bottom:0;">en_GB</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-gb" lang="en-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-gb" lang="en-gb" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-gd" lang="en-gd" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Grenada)</p>
            <p style="margin-bottom:0;">en_GD</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-gd" lang="en-gd" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-gd" lang="en-gd" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-gh" lang="en-gh" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Ghana)</p>
            <p style="margin-bottom:0;">en_GH</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-gh" lang="en-gh" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-gh" lang="en-gh" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-gi" lang="en-gi" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Gibraltar)</p>
            <p style="margin-bottom:0;">en_GI</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-gi" lang="en-gi" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-gi" lang="en-gi" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-gm" lang="en-gm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Gambia)</p>
            <p style="margin-bottom:0;">en_GM</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-gm" lang="en-gm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-gm" lang="en-gm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-gr" lang="en-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Greece)</p>
            <p style="margin-bottom:0;">en_GR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-gr" lang="en-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 4:30 PM</p>
            <p>Jan 28, 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">1/28/2008, 4:30:05 PM PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-gr" lang="en-gr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-gy" lang="en-gy" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Guyana)</p>
            <p style="margin-bottom:0;">en_GY</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-gy" lang="en-gy" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-gy" lang="en-gy" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-hk" lang="en-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Hong Kong SAR China)</p>
            <p style="margin-bottom:0;">en_HK</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-hk" lang="en-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/1/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-hk" lang="en-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Croatia)</p>
            <p style="margin-bottom:0;">en_HR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-hr" lang="en-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Hungary)</p>
            <p style="margin-bottom:0;">en_HU</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-hu" lang="en-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Indonesia)</p>
            <p style="margin-bottom:0;">en_ID</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-id" lang="en-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-ie" lang="en-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Ireland)</p>
            <p style="margin-bottom:0;">en_IE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-ie" lang="en-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-ie" lang="en-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-il" lang="en-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Israel)</p>
            <p style="margin-bottom:0;">en_IL</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-il" lang="en-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-il" lang="en-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-in" lang="en-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (India)</p>
            <p style="margin-bottom:0;">en_IN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-in" lang="en-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28-Jan-2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-in" lang="en-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Iceland)</p>
            <p style="margin-bottom:0;">en_IS</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-is" lang="en-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-it" lang="en-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Italy)</p>
            <p style="margin-bottom:0;">en_IT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-it" lang="en-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-it" lang="en-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-jm" lang="en-jm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Jamaica)</p>
            <p style="margin-bottom:0;">en_JM</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-jm" lang="en-jm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-jm" lang="en-jm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-jp" lang="en-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Japan)</p>
            <p style="margin-bottom:0;">en_JP</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-jp" lang="en-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-jp" lang="en-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-ke" lang="en-ke" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Kenya)</p>
            <p style="margin-bottom:0;">en_KE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-ke" lang="en-ke" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-ke" lang="en-ke" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-kn" lang="en-kn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (St. Kitts &amp; Nevis)</p>
            <p style="margin-bottom:0;">en_KN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-kn" lang="en-kn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-kn" lang="en-kn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-kr" lang="en-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (South Korea)</p>
            <p style="margin-bottom:0;">en_KR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-kr" lang="en-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 4:30 PM</p>
            <p>Jan 28, 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">1/28/2008, 4:30:05 PM PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-kr" lang="en-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-ky" lang="en-ky" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Cayman Islands)</p>
            <p style="margin-bottom:0;">en_KY</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-ky" lang="en-ky" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-ky" lang="en-ky" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-lc" lang="en-lc" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (St. Lucia)</p>
            <p style="margin-bottom:0;">en_LC</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-lc" lang="en-lc" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-lc" lang="en-lc" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Liechtenstein)</p>
            <p style="margin-bottom:0;">en_LI</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-li" lang="en-li" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-lr" lang="en-lr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Liberia)</p>
            <p style="margin-bottom:0;">en_LR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-lr" lang="en-lr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-lr" lang="en-lr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-lt" lang="en-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Lithuania)</p>
            <p style="margin-bottom:0;">en_LT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-lt" lang="en-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-lt" lang="en-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-lu" lang="en-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Luxembourg)</p>
            <p style="margin-bottom:0;">en_LU</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-lu" lang="en-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-lu" lang="en-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Latvia)</p>
            <p style="margin-bottom:0;">en_LV</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-lv" lang="en-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-mc" lang="en-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Monaco)</p>
            <p style="margin-bottom:0;">en_MC</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-mc" lang="en-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-mc" lang="en-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-me" lang="en-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Montenegro)</p>
            <p style="margin-bottom:0;">en_ME</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-me" lang="en-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-me" lang="en-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-mg" lang="en-mg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Madagascar)</p>
            <p style="margin-bottom:0;">en_MG</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-mg" lang="en-mg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-mg" lang="en-mg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (North Macedonia)</p>
            <p style="margin-bottom:0;">en_MK</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-mk" lang="en-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-mt" lang="en-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Malta)</p>
            <p style="margin-bottom:0;">en_MT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-mt" lang="en-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-mt" lang="en-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-mu" lang="en-mu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Mauritius)</p>
            <p style="margin-bottom:0;">en_MU</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-mu" lang="en-mu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-mu" lang="en-mu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-mw" lang="en-mw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Malawi)</p>
            <p style="margin-bottom:0;">en_MW</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-mw" lang="en-mw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-mw" lang="en-mw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-mx" lang="en-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Mexico)</p>
            <p style="margin-bottom:0;">en_MX</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-mx" lang="en-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-mx" lang="en-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-my" lang="en-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Malaysia)</p>
            <p style="margin-bottom:0;">en_MY</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-my" lang="en-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-my" lang="en-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-na" lang="en-na" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Namibia)</p>
            <p style="margin-bottom:0;">en_NA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-na" lang="en-na" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-na" lang="en-na" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-ng" lang="en-ng" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Nigeria)</p>
            <p style="margin-bottom:0;">en_NG</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-ng" lang="en-ng" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-ng" lang="en-ng" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-nl" lang="en-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Netherlands)</p>
            <p style="margin-bottom:0;">en_NL</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-nl" lang="en-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-nl" lang="en-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Norway)</p>
            <p style="margin-bottom:0;">en_NO</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-no" lang="en-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-nz" lang="en-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (New Zealand)</p>
            <p style="margin-bottom:0;">en_NZ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-nz" lang="en-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28/01/2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-nz" lang="en-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-pg" lang="en-pg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Papua New Guinea)</p>
            <p style="margin-bottom:0;">en_PG</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-pg" lang="en-pg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-pg" lang="en-pg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Philippines)</p>
            <p style="margin-bottom:0;">en_PH</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 4:30 PM</p>
            <p>Jan 28, 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">1/28/2008, 4:30:05 PM PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-ph" lang="en-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-pk" lang="en-pk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Pakistan)</p>
            <p style="margin-bottom:0;">en_PK</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-pk" lang="en-pk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28-Jan-2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-pk" lang="en-pk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Poland)</p>
            <p style="margin-bottom:0;">en_PL</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-pl" lang="en-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-pt" lang="en-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Portugal)</p>
            <p style="margin-bottom:0;">en_PT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-pt" lang="en-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-pt" lang="en-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Romania)</p>
            <p style="margin-bottom:0;">en_RO</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-ro" lang="en-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Serbia)</p>
            <p style="margin-bottom:0;">en_RS</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-rs" lang="en-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-rw" lang="en-rw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Rwanda)</p>
            <p style="margin-bottom:0;">en_RW</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-rw" lang="en-rw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-rw" lang="en-rw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Saudi Arabia)</p>
            <p style="margin-bottom:0;">en_SA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 4:30 PM</p>
            <p>Jan 28, 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">1/28/2008, 4:30:05 PM PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-sa" lang="en-sa" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-sb" lang="en-sb" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Solomon Islands)</p>
            <p style="margin-bottom:0;">en_SB</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-sb" lang="en-sb" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-sb" lang="en-sb" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-sc" lang="en-sc" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Seychelles)</p>
            <p style="margin-bottom:0;">en_SC</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-sc" lang="en-sc" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-sc" lang="en-sc" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-se" lang="en-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Sweden)</p>
            <p style="margin-bottom:0;">en_SE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-se" lang="en-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008-01-28, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">2008-01-28, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-se" lang="en-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Singapore)</p>
            <p style="margin-bottom:0;">en_SG</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/1/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-sg" lang="en-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-sh" lang="en-sh" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (St. Helena)</p>
            <p style="margin-bottom:0;">en_SH</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-sh" lang="en-sh" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-sh" lang="en-sh" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-si" lang="en-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Slovenia)</p>
            <p style="margin-bottom:0;">en_SI</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-si" lang="en-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-si" lang="en-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-sk" lang="en-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Slovakia)</p>
            <p style="margin-bottom:0;">en_SK</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-sk" lang="en-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-sk" lang="en-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-sl" lang="en-sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Sierra Leone)</p>
            <p style="margin-bottom:0;">en_SL</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-sl" lang="en-sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-sl" lang="en-sl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-sx" lang="en-sx" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Sint Maarten)</p>
            <p style="margin-bottom:0;">en_SX</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-sx" lang="en-sx" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-sx" lang="en-sx" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-sz" lang="en-sz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Eswatini)</p>
            <p style="margin-bottom:0;">en_SZ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-sz" lang="en-sz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-sz" lang="en-sz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Thailand)</p>
            <p style="margin-bottom:0;">en_TH</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2551 BE, 16:30</p>
            <p>Jan 28, 2551 BE, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2551 BE, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-th" lang="en-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-to" lang="en-to" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Tonga)</p>
            <p style="margin-bottom:0;">en_TO</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-to" lang="en-to" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-to" lang="en-to" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Turkey)</p>
            <p style="margin-bottom:0;">en_TR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-tr" lang="en-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-tt" lang="en-tt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Trinidad &amp; Tobago)</p>
            <p style="margin-bottom:0;">en_TT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-tt" lang="en-tt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-tt" lang="en-tt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-tw" lang="en-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Taiwan)</p>
            <p style="margin-bottom:0;">en_TW</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-tw" lang="en-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 4:30 PM</p>
            <p>Jan 28, 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">1/28/2008, 4:30:05 PM PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-tw" lang="en-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-tz" lang="en-tz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Tanzania)</p>
            <p style="margin-bottom:0;">en_TZ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-tz" lang="en-tz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-tz" lang="en-tz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-ug" lang="en-ug" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Uganda)</p>
            <p style="margin-bottom:0;">en_UG</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-ug" lang="en-ug" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-ug" lang="en-ug" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-us" lang="en-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (United States)</p>
            <p style="margin-bottom:0;">en_US</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-us" lang="en-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 4:30 PM</p>
            <p>Jan 28, 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">1/28/2008, 4:30:05 PM PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-us" lang="en-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-vc" lang="en-vc" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (St. Vincent &amp; Grenadines)</p>
            <p style="margin-bottom:0;">en_VC</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-vc" lang="en-vc" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-vc" lang="en-vc" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-vu" lang="en-vu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Vanuatu)</p>
            <p style="margin-bottom:0;">en_VU</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-vu" lang="en-vu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-vu" lang="en-vu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-ws" lang="en-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (Samoa)</p>
            <p style="margin-bottom:0;">en_WS</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-ws" lang="en-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 pm</p>
            <p>28 Jan 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-ws" lang="en-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>English (South Africa)</p>
            <p style="margin-bottom:0;">en_ZA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008/01/28, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">2008/01/28, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="en-za" lang="en-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Andorra)</p>
            <p style="margin-bottom:0;">es_AD</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 16:30</p>
            <p>28 ene 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-ad" lang="es-ad" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Argentina)</p>
            <p style="margin-bottom:0;">es_AR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 16:30</p>
            <p>28 ene 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-ar" lang="es-ar" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Bolivia)</p>
            <p style="margin-bottom:0;">es_BO</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 16:30</p>
            <p>28 ene de 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-bo" lang="es-bo" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-cl" lang="es-cl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Chile)</p>
            <p style="margin-bottom:0;">es_CL</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-cl" lang="es-cl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28-01-2008, 16:30</p>
            <p>28-01-2008 16:30:05</p>
            <p style="margin-bottom:0;">28-01-2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-cl" lang="es-cl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Colombia)</p>
            <p style="margin-bottom:0;">es_CO</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 p.&nbsp;m.</p>
            <p>28/01/2008, 4:30:05 p.&nbsp;m.</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 p.&nbsp;m. GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-co" lang="es-co" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 p.&nbsp;m.</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Costa Rica)</p>
            <p style="margin-bottom:0;">es_CR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 16:30</p>
            <p>28 ene 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-cr" lang="es-cr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (República Dominicana)</p>
            <p style="margin-bottom:0;">es_DO</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 4:30 p.&nbsp;m.</p>
            <p>28 ene 2008 4:30:05 p.&nbsp;m.</p>
            <p style="margin-bottom:0;">28/1/2008, 4:30:05 p.&nbsp;m. GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-do" lang="es-do" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 p.&nbsp;m.</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-ec" lang="es-ec" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Ecuador)</p>
            <p style="margin-bottom:0;">es_EC</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-ec" lang="es-ec" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 16:30</p>
            <p>28 ene 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-ec" lang="es-ec" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (España)</p>
            <p style="margin-bottom:0;">es_ES</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 16:30</p>
            <p>28 ene 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-es" lang="es-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Guatemala)</p>
            <p style="margin-bottom:0;">es_GT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28/01/2008 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-gt" lang="es-gt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Honduras)</p>
            <p style="margin-bottom:0;">es_HN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 16:30</p>
            <p>28 ene 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-hn" lang="es-hn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-mx" lang="es-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (México)</p>
            <p style="margin-bottom:0;">es_MX</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-mx" lang="es-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 ene 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-mx" lang="es-mx" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Nicaragua)</p>
            <p style="margin-bottom:0;">es_NI</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 16:30</p>
            <p>28 ene 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-ni" lang="es-ni" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Panamá)</p>
            <p style="margin-bottom:0;">es_PA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>01/28/2008, 4:30 p.&nbsp;m.</p>
            <p>01/28/2008 4:30:05 p.&nbsp;m.</p>
            <p style="margin-bottom:0;">01/28/2008, 4:30:05 p.&nbsp;m. GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-pa" lang="es-pa" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 p.&nbsp;m.</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-pe" lang="es-pe" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Perú)</p>
            <p style="margin-bottom:0;">es_PE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-pe" lang="es-pe" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 ene. 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-pe" lang="es-pe" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Puerto Rico)</p>
            <p style="margin-bottom:0;">es_PR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>01/28/2008, 4:30 p.&nbsp;m.</p>
            <p>01/28/2008 4:30:05 p.&nbsp;m.</p>
            <p style="margin-bottom:0;">01/28/2008, 4:30:05 p.&nbsp;m. GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-pr" lang="es-pr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 p.&nbsp;m.</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Paraguay)</p>
            <p style="margin-bottom:0;">es_PY</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 16:30</p>
            <p>28 ene. 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-py" lang="es-py" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (El Salvador)</p>
            <p style="margin-bottom:0;">es_SV</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 16:30</p>
            <p>28 ene 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-sv" lang="es-sv" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Estados Unidos)</p>
            <p style="margin-bottom:0;">es_US</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 4:30 p.&nbsp;m.</p>
            <p>28 ene 2008, 4:30:05 p.&nbsp;m.</p>
            <p style="margin-bottom:0;">28/1/2008, 4:30:05 p.&nbsp;m. PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-us" lang="es-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 p.&nbsp;m.</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Uruguay)</p>
            <p style="margin-bottom:0;">es_UY</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 16:30</p>
            <p>28 ene. 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-uy" lang="es-uy" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Español (Venezuela)</p>
            <p style="margin-bottom:0;">es_VE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 4:30 p.&nbsp;m.</p>
            <p>28 ene. 2008 4:30:05 p.&nbsp;m.</p>
            <p style="margin-bottom:0;">28/1/2008, 4:30:05 p.&nbsp;m. GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="es-ve" lang="es-ve" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 p.&nbsp;m.</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Eesti (Eesti)</p>
            <p style="margin-bottom:0;">et_EE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008 16:30</p>
            <p>28. jaan 2008 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008 16:30:05 GMT −8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="et-ee" lang="et-ee" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="eu-es" lang="eu-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Euskara (Espainia)</p>
            <p style="margin-bottom:0;">eu_ES</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="eu-es" lang="eu-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008/1/28 16:30</p>
            <p>2008(e)ko urt. 28(a) 16:30:05</p>
            <p style="margin-bottom:0;">2008/1/28 16:30:05 (PST)</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="eu-es" lang="eu-es" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Suomi (Suomi)</p>
            <p style="margin-bottom:0;">fi_FI</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.1.2008 16.30</p>
            <p>28.1.2008 klo 16.30.05</p>
            <p style="margin-bottom:0;">28.1.2008 16.30.05 UTC-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="fi-fi" lang="fi-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16.30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Français (Belgique)</p>
            <p style="margin-bottom:0;">fr_BE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 janv. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 UTC−8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="fr-be" lang="fr-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Français (Canada)</p>
            <p style="margin-bottom:0;">fr_CA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008-01-28 16 h 30</p>
            <p>28 janv. 2008, 16 h 30 min 05 s</p>
            <p style="margin-bottom:0;">2008-01-28 16 h 30 min 05 s HNP</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="fr-ca" lang="fr-ca" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16 h 30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Français (Suisse)</p>
            <p style="margin-bottom:0;">fr_CH</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008 16:30</p>
            <p>28 janv. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008 16:30:05 UTC−8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="fr-ch" lang="fr-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Français (France)</p>
            <p style="margin-bottom:0;">fr_FR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 janv. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 UTC−8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="fr-fr" lang="fr-fr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="fr-gn" lang="fr-gn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Français (Guinée)</p>
            <p style="margin-bottom:0;">fr_GN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="fr-gn" lang="fr-gn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 janv. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 UTC−8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="fr-gn" lang="fr-gn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="fr-ht" lang="fr-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Français (Haïti)</p>
            <p style="margin-bottom:0;">fr_HT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="fr-ht" lang="fr-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 janv. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 UTC−8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="fr-ht" lang="fr-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="fr-km" lang="fr-km" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Français (Comores)</p>
            <p style="margin-bottom:0;">fr_KM</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="fr-km" lang="fr-km" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 janv. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 UTC−8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="fr-km" lang="fr-km" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="fr-lu" lang="fr-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Français (Luxembourg)</p>
            <p style="margin-bottom:0;">fr_LU</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="fr-lu" lang="fr-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 janv. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 UTC−8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="fr-lu" lang="fr-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="fr-ma" lang="fr-ma" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Français (Maroc)</p>
            <p style="margin-bottom:0;">fr_MA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="fr-ma" lang="fr-ma" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 jan. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 UTC−8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="fr-ma" lang="fr-ma" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="fr-mc" lang="fr-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Français (Monaco)</p>
            <p style="margin-bottom:0;">fr_MC</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="fr-mc" lang="fr-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 janv. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 UTC−8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="fr-mc" lang="fr-mc" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="fr-mr" lang="fr-mr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Français (Mauritanie)</p>
            <p style="margin-bottom:0;">fr_MR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="fr-mr" lang="fr-mr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 4:30 PM</p>
            <p>28 janv. 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">28/01/2008 4:30:05 PM UTC−8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="fr-mr" lang="fr-mr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="fr-wf" lang="fr-wf" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Français (Wallis-et-Futuna)</p>
            <p style="margin-bottom:0;">fr_WF</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="fr-wf" lang="fr-wf" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 janv. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 UTC−8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="fr-wf" lang="fr-wf" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ga-ie" lang="ga-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Gaeilge (Éire)</p>
            <p style="margin-bottom:0;">ga_IE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ga-ie" lang="ga-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 Ean 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 ACAC</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ga-ie" lang="ga-ie" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="gu-in" lang="gu-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>ગુજરાતી (ભારત)</p>
            <p style="margin-bottom:0;">gu_IN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="gu-in" lang="gu-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008 04:30 PM</p>
            <p>28 જાન્યુ, 2008 04:30:05 PM</p>
            <p style="margin-bottom:0;">28/1/2008 04:30:05 PM GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="gu-in" lang="gu-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">04:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="haw-us" lang="haw-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>ʻŌlelo Hawaiʻi (ʻAmelika Hui Pū ʻIa)</p>
            <p style="margin-bottom:0;">haw_US</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="haw-us" lang="haw-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/i/2008 4:30 PM</p>
            <p>28 Ian. 2008 4:30:05 PM</p>
            <p style="margin-bottom:0;">28/i/2008 4:30:05 PM GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="haw-us" lang="haw-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="hi-in" lang="hi-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>हिन्दी (भारत)</p>
            <p style="margin-bottom:0;">hi_IN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="hi-in" lang="hi-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 4:30 pm</p>
            <p>28 जन॰ 2008, 4:30:05 pm</p>
            <p style="margin-bottom:0;">28/1/2008, 4:30:05 pm GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="hi-in" lang="hi-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 pm</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Hmong (United States)</p>
            <p style="margin-bottom:0;">hmn_US</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 4:30 PM</p>
            <p>Jan 28, 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">1/28/2008, 4:30:05 PM PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="hmn-us" lang="hmn-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Hrvatski (Hrvatska)</p>
            <p style="margin-bottom:0;">hr_HR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28. 01. 2008. 16:30</p>
            <p>28. sij 2008. 16:30:05</p>
            <p style="margin-bottom:0;">28. 01. 2008. 16:30:05 GMT -8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="hr-hr" lang="hr-hr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Haitian Creole (Haiti)</p>
            <p style="margin-bottom:0;">ht_HT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 16:30</p>
            <p>Jan 28, 2008, 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ht-ht" lang="ht-ht" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Haitian Creole (United States)</p>
            <p style="margin-bottom:0;">ht_US</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 4:30 PM</p>
            <p>Jan 28, 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">1/28/2008, 4:30:05 PM PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ht-us" lang="ht-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Magyar (Magyarország)</p>
            <p style="margin-bottom:0;">hu_HU</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008. 01. 28. 16:30</p>
            <p>2008. jan. 28. 16:30:05</p>
            <p style="margin-bottom:0;">2008. 01. 28. 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="hu-hu" lang="hu-hu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="hy-am" lang="hy-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Հայերեն (Հայաստան)</p>
            <p style="margin-bottom:0;">hy_AM</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="hy-am" lang="hy-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 հնվ, 2008 թ., 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="hy-am" lang="hy-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Indonesia (Indonesia)</p>
            <p style="margin-bottom:0;">in_ID</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16.30</p>
            <p>28 Jan 2008 16.30.05</p>
            <p style="margin-bottom:0;">28/01/2008 16.30.05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="in-id" lang="in-id" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16.30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Íslenska (Ísland)</p>
            <p style="margin-bottom:0;">is_IS</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.1.2008, 16:30</p>
            <p>28. jan. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28.1.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="is-is" lang="is-is" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Italiano (Svizzera)</p>
            <p style="margin-bottom:0;">it_CH</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 gen 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="it-ch" lang="it-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Italiano (Italia)</p>
            <p style="margin-bottom:0;">it_IT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28 gen 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="it-it" lang="it-it" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>עברית (ישראל)</p>
            <p style="margin-bottom:0;">iw_IL</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.1.2008, 16:30</p>
            <p>28 בינו׳ 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28.1.2008, 16:30:05 GMT-8‎</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="iw-il" lang="iw-il" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ja-jp" lang="ja-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>日本語 (日本)</p>
            <p style="margin-bottom:0;">ja_JP</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ja-jp" lang="ja-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008/01/28 16:30</p>
            <p>2008/01/28 16:30:05</p>
            <p style="margin-bottom:0;">2008/01/28 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ja-jp" lang="ja-jp" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ji-us" lang="ji-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Yiddish (United States)</p>
            <p style="margin-bottom:0;">ji_US</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ji-us" lang="ji-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 4:30 PM</p>
            <p>Jan 28, 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">1/28/2008, 4:30:05 PM PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ji-us" lang="ji-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ka-ge" lang="ka-ge" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>ქართული (საქართველო)</p>
            <p style="margin-bottom:0;">ka_GE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ka-ge" lang="ka-ge" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 იან. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ka-ge" lang="ka-ge" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="kk-kz" lang="kk-kz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Қазақ тілі (Қазақстан)</p>
            <p style="margin-bottom:0;">kk_KZ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="kk-kz" lang="kk-kz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>2008 ж. 28 қаң., 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="kk-kz" lang="kk-kz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="kl-gl" lang="kl-gl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Kalaallisut (Kalaallit Nunaat)</p>
            <p style="margin-bottom:0;">kl_GL</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="kl-gl" lang="kl-gl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008-01-28 16.30</p>
            <p>2008 jan 28 16.30.05</p>
            <p style="margin-bottom:0;">2008-01-28 16.30.05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="kl-gl" lang="kl-gl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16.30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="km-kh" lang="km-kh" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>ខ្មែរ (កម្ពុជា)</p>
            <p style="margin-bottom:0;">km_KH</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="km-kh" lang="km-kh" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 4:30 PM</p>
            <p>28 មករា 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">28/1/2008, 4:30:05 PM ម៉ោង​សកល -8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="km-kh" lang="km-kh" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="kn-in" lang="kn-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>ಕನ್ನಡ (ಭಾರತ)</p>
            <p style="margin-bottom:0;">kn_IN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="kn-in" lang="kn-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008 04:30 ಅಪರಾಹ್ನ</p>
            <p>ಜನವರಿ 28, 2008 04:30:05 ಅಪರಾಹ್ನ</p>
            <p style="margin-bottom:0;">28/1/2008 04:30:05 ಅಪರಾಹ್ನ GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="kn-in" lang="kn-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">04:30 ಅಪರಾಹ್ನ</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>한국어(대한민국)</p>
            <p style="margin-bottom:0;">ko_KR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008. 1. 28. 오후 4:30</p>
            <p>2008. 1. 28. 오후 4:30:05</p>
            <p style="margin-bottom:0;">2008. 1. 28. 오후 4시 30분 5초 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ko-kr" lang="ko-kr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">오후 4:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ky-kg" lang="ky-kg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Kyrgyz (Kyrgyzstan)</p>
            <p style="margin-bottom:0;">ky_KG</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ky-kg" lang="ky-kg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008 16:30</p>
            <p>2008-ж., 28-Jan 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ky-kg" lang="ky-kg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="lb-lu" lang="lb-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Lëtzebuergesch (Lëtzebuerg)</p>
            <p style="margin-bottom:0;">lb_LU</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="lb-lu" lang="lb-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008 16:30</p>
            <p>28. Jan. 2008 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="lb-lu" lang="lb-lu" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="lo-la" lang="lo-la" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Lao (Laos)</p>
            <p style="margin-bottom:0;">lo_LA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="lo-la" lang="lo-la" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 16:30</p>
            <p>28 Jan 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008, 16 ໂມງ 30 ນາທີ 05 ວິນາທີ GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="lo-la" lang="lo-la" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Lietuvių (Lietuva)</p>
            <p style="margin-bottom:0;">lt_LT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008-01-28 16:30</p>
            <p>2008-01-28 16:30:05</p>
            <p style="margin-bottom:0;">2008-01-28 16:30:05 GMT−8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="lt-lt" lang="lt-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="lu-cd" lang="lu-cd" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Luba-Katanga (Congo - Kinshasa)</p>
            <p style="margin-bottom:0;">lu_CD</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="lu-cd" lang="lu-cd" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008 16:30</p>
            <p>28 Jan 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="lu-cd" lang="lu-cd" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Latviešu (Latvija)</p>
            <p style="margin-bottom:0;">lv_LV</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008 16:30</p>
            <p>2008. gada 28. janv. 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="lv-lv" lang="lv-lv" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="mi-nz" lang="mi-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Te reo (New Zealand)</p>
            <p style="margin-bottom:0;">mi_NZ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="mi-nz" lang="mi-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28-01-2008 4:30 PM</p>
            <p>28 Kohi 2008 4:30:05 PM</p>
            <p style="margin-bottom:0;">28-01-2008 4:30:05 PM GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="mi-nz" lang="mi-nz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Македонски (Северна Македонија)</p>
            <p style="margin-bottom:0;">mk_MK</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.1.2008, во 16:30</p>
            <p>28.1.2008, во 16:30:05</p>
            <p style="margin-bottom:0;">28.1.2008, во 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="mk-mk" lang="mk-mk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ml-in" lang="ml-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>മലയാളം (ഇന്ത്യ)</p>
            <p style="margin-bottom:0;">ml_IN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ml-in" lang="ml-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008 4:30 PM</p>
            <p>2008, ജനു 28 4:30:05 PM</p>
            <p style="margin-bottom:0;">28/1/2008 4:30:05 PM ജിഎംടി -8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ml-in" lang="ml-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="mr-in" lang="mr-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>मराठी (भारत)</p>
            <p style="margin-bottom:0;">mr_IN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="mr-in" lang="mr-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>२८/१/२००८, ४:३० PM</p>
            <p>२८ जाने, २००८, ४:३०:०५ PM</p>
            <p style="margin-bottom:0;">२८/१/२००८, ४:३०:०५ PM [GMT]-८</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="mr-in" lang="mr-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">४:३० PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ms-bn" lang="ms-bn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Melayu (Brunei)</p>
            <p style="margin-bottom:0;">ms_BN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ms-bn" lang="ms-bn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 PTG</p>
            <p>28 Jan 2008, 4:30:05 PTG</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 PTG GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ms-bn" lang="ms-bn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PTG</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Melayu (Malaysia)</p>
            <p style="margin-bottom:0;">ms_MY</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 4:30 PTG</p>
            <p>28 Jan 2008, 4:30:05 PTG</p>
            <p style="margin-bottom:0;">28/01/2008, 4:30:05 PTG GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ms-my" lang="ms-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PTG</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="mt-mt" lang="mt-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Malti (Malta)</p>
            <p style="margin-bottom:0;">mt_MT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="mt-mt" lang="mt-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 Jan 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="mt-mt" lang="mt-mt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="my-mm" lang="my-mm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>မြန်မာ (မြန်မာ)</p>
            <p style="margin-bottom:0;">my_MM</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="my-mm" lang="my-mm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>၂၈-၀၁-၂၀၀၈ ၁၆:၃၀</p>
            <p>၂၀၀၈- ဇန် ၂၈ ၁၆:၃၀:၀၅</p>
            <p style="margin-bottom:0;">၂၈-၀၁-၂၀၀၈ GMT-၈ ၁၆:၃၀:၀၅</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="my-mm" lang="my-mm" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">၁၆:၃၀</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ne-np" lang="ne-np" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Nepali (Nepal)</p>
            <p style="margin-bottom:0;">ne_NP</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ne-np" lang="ne-np" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>२००८/१/२८, १६:३०</p>
            <p>२००८ Jan २८, १६:३०:०५</p>
            <p style="margin-bottom:0;">२००८/१/२८, १६:३०:०५ GMT-८</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ne-np" lang="ne-np" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">१६:३०</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="nl-aw" lang="nl-aw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Nederlands (Aruba)</p>
            <p style="margin-bottom:0;">nl_AW</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="nl-aw" lang="nl-aw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28-01-2008 16:30</p>
            <p>28 jan. 2008 16:30:05</p>
            <p style="margin-bottom:0;">28-01-2008 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="nl-aw" lang="nl-aw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="nl-be" lang="nl-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Nederlands (België)</p>
            <p style="margin-bottom:0;">nl_BE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="nl-be" lang="nl-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 jan. 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="nl-be" lang="nl-be" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Nederlands (Nederland)</p>
            <p style="margin-bottom:0;">nl_NL</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28-01-2008 16:30</p>
            <p>28 jan. 2008 16:30:05</p>
            <p style="margin-bottom:0;">28-01-2008 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="nl-nl" lang="nl-nl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="nl-sr" lang="nl-sr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Nederlands (Suriname)</p>
            <p style="margin-bottom:0;">nl_SR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="nl-sr" lang="nl-sr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28-01-2008 16:30</p>
            <p>28 jan. 2008 16:30:05</p>
            <p style="margin-bottom:0;">28-01-2008 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="nl-sr" lang="nl-sr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Norsk (Norge)</p>
            <p style="margin-bottom:0;">no_NO</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28. jan. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="no-no" lang="no-no" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="pa-in" lang="pa-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>ਪੰਜਾਬੀ (ਭਾਰਤ)</p>
            <p style="margin-bottom:0;">pa_IN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="pa-in" lang="pa-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 4:30 ਬਾ.ਦੁ.</p>
            <p>28 ਜਨ 2008, 4:30:05 ਬਾ.ਦੁ.</p>
            <p style="margin-bottom:0;">28/1/2008, 4:30:05 ਬਾ.ਦੁ. GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="pa-in" lang="pa-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 ਬਾ.ਦੁ.</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Polski (Polska)</p>
            <p style="margin-bottom:0;">pl_PL</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 sty 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="pl-pl" lang="pl-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ps-af" lang="ps-af" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Pashto (Afghanistan)</p>
            <p style="margin-bottom:0;">ps_AF</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ps-af" lang="ps-af" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>B ۱۳۸۶/۱۱/۸ ۱۶:۳۰</p>
            <p>BC ۱۳۸۶ Nov ۸ ۱۶:۳۰:۰۵</p>
            <p style="margin-bottom:0;">B ۱۳۸۶/۱۱/۸ ۱۶:۳۰:۰۵ (GMT-۸)</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ps-af" lang="ps-af" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">۱۶:۳۰</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Saturday – Friday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="pt-ao" lang="pt-ao" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Português (Angola)</p>
            <p style="margin-bottom:0;">pt_AO</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="pt-ao" lang="pt-ao" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28/01/2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="pt-ao" lang="pt-ao" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Português (Brasil)</p>
            <p style="margin-bottom:0;">pt_BR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 de jan. de 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="pt-br" lang="pt-br" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="pt-cv" lang="pt-cv" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Português (Cabo Verde)</p>
            <p style="margin-bottom:0;">pt_CV</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="pt-cv" lang="pt-cv" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28/01/2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="pt-cv" lang="pt-cv" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="pt-mz" lang="pt-mz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Português (Moçambique)</p>
            <p style="margin-bottom:0;">pt_MZ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="pt-mz" lang="pt-mz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28/01/2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="pt-mz" lang="pt-mz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Português (Portugal)</p>
            <p style="margin-bottom:0;">pt_PT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28/01/2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="pt-pt" lang="pt-pt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="pt-st" lang="pt-st" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Português (São Tomé e Príncipe)</p>
            <p style="margin-bottom:0;">pt_ST</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="pt-st" lang="pt-st" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008, 16:30</p>
            <p>28/01/2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="pt-st" lang="pt-st" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="rm-ch" lang="rm-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Rumantsch (Svizra)</p>
            <p style="margin-bottom:0;">rm_CH</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="rm-ch" lang="rm-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28-01-2008 16:30</p>
            <p>28-01-2008 16:30:05</p>
            <p style="margin-bottom:0;">28-01-2008 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="rm-ch" lang="rm-ch" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="rn-bi" lang="rn-bi" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Rundi (Burundi)</p>
            <p style="margin-bottom:0;">rn_BI</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="rn-bi" lang="rn-bi" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008 16:30</p>
            <p>28 Jan 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="rn-bi" lang="rn-bi" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ro-md" lang="ro-md" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Română (Republica Moldova)</p>
            <p style="margin-bottom:0;">ro_MD</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ro-md" lang="ro-md" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 ian. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ro-md" lang="ro-md" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Română (România)</p>
            <p style="margin-bottom:0;">ro_RO</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 ian. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ro-ro" lang="ro-ro" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Русский (Армения)</p>
            <p style="margin-bottom:0;">ru_AM</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 янв. 2008 г., 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ru-am" lang="ru-am" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ru-by" lang="ru-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Русский (Беларусь)</p>
            <p style="margin-bottom:0;">ru_BY</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ru-by" lang="ru-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 янв. 2008 г., 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ru-by" lang="ru-by" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ru-kg" lang="ru-kg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Русский (Киргизия)</p>
            <p style="margin-bottom:0;">ru_KG</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ru-kg" lang="ru-kg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 янв. 2008 г., 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ru-kg" lang="ru-kg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ru-kz" lang="ru-kz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Русский (Казахстан)</p>
            <p style="margin-bottom:0;">ru_KZ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ru-kz" lang="ru-kz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 янв. 2008 г., 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ru-kz" lang="ru-kz" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Русский (Литва)</p>
            <p style="margin-bottom:0;">ru_LT</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 янв. 2008 г., 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ru-lt" lang="ru-lt" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ru-md" lang="ru-md" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Русский (Молдова)</p>
            <p style="margin-bottom:0;">ru_MD</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ru-md" lang="ru-md" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 янв. 2008 г., 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ru-md" lang="ru-md" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Русский (Польша)</p>
            <p style="margin-bottom:0;">ru_PL</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 янв. 2008 г., 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ru-pl" lang="ru-pl" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Русский (Россия)</p>
            <p style="margin-bottom:0;">ru_RU</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 янв. 2008 г., 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ru-ru" lang="ru-ru" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ru-ua" lang="ru-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Русский (Украина)</p>
            <p style="margin-bottom:0;">ru_UA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ru-ua" lang="ru-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 янв. 2008 г., 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ru-ua" lang="ru-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="sh-ba" lang="sh-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Serbian (Latin) (Bosnia and Herzegovina)</p>
            <p style="margin-bottom:0;">sh_BA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="sh-ba" lang="sh-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.1.2008. 16:30</p>
            <p>28. 1. 2008. 16:30:05</p>
            <p style="margin-bottom:0;">28.1.2008. 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="sh-ba" lang="sh-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="sh-cs" lang="sh-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Serbian (Latin) (Serbia)</p>
            <p style="margin-bottom:0;">sh_CS</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="sh-cs" lang="sh-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.1.2008. 16:30</p>
            <p>28. 1. 2008. 16:30:05</p>
            <p style="margin-bottom:0;">28.1.2008. 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="sh-cs" lang="sh-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="sh-me" lang="sh-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Montenegrin (Montenegro)</p>
            <p style="margin-bottom:0;">sh_ME</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="sh-me" lang="sh-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.1.2008. 16:30</p>
            <p>28. 1. 2008. 16:30:05</p>
            <p style="margin-bottom:0;">28.1.2008. 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="sh-me" lang="sh-me" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Slovenčina (Slovensko)</p>
            <p style="margin-bottom:0;">sk_SK</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28. 1. 2008 16:30</p>
            <p>28. 1. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28. 1. 2008 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="sk-sk" lang="sk-sk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Slovenščina (Slovenija)</p>
            <p style="margin-bottom:0;">sl_SI</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28. 01. 2008, 16:30</p>
            <p>28. jan. 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28. 01. 2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="sl-si" lang="sl-si" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Samoan (United States)</p>
            <p style="margin-bottom:0;">sm_US</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 4:30 PM</p>
            <p>Jan 28, 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">1/28/2008, 4:30:05 PM PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="sm-us" lang="sm-us" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Samoan (Samoa)</p>
            <p style="margin-bottom:0;">sm_WS</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 4:30 PM</p>
            <p>Jan 28, 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">1/28/2008, 4:30:05 PM PST</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="sm-ws" lang="sm-ws" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="so-dj" lang="so-dj" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Somali (Djibouti)</p>
            <p style="margin-bottom:0;">so_DJ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="so-dj" lang="so-dj" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 4:30 PM</p>
            <p>28-Jan-2008 ee 4:30:05 PM</p>
            <p style="margin-bottom:0;">28/01/2008 4:30:05 PM GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="so-dj" lang="so-dj" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Saturday – Friday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="so-so" lang="so-so" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Somali (Somalia)</p>
            <p style="margin-bottom:0;">so_SO</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="so-so" lang="so-so" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 4:30 PM</p>
            <p>28-Jan-2008 ee 4:30:05 PM</p>
            <p style="margin-bottom:0;">28/01/2008 4:30:05 PM GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="so-so" lang="so-so" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Shqip (Shqipëri)</p>
            <p style="margin-bottom:0;">sq_AL</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.1.2008, 4:30 e pasdites</p>
            <p>28 jan 2008, 4:30:05 e pasdites</p>
            <p style="margin-bottom:0;">28.1.2008, 4:30:05 e pasdites, GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="sq-al" lang="sq-al" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 e pasdites</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="sr-ba" lang="sr-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Serbian (Cyrillic) (Bosnia and Herzegovina)</p>
            <p style="margin-bottom:0;">sr_BA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="sr-ba" lang="sr-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.1.2008. 16:30</p>
            <p>28. 1. 2008. 16:30:05</p>
            <p style="margin-bottom:0;">28.1.2008. 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="sr-ba" lang="sr-ba" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="sr-cs" lang="sr-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Serbian (Cyrillic) (Serbia)</p>
            <p style="margin-bottom:0;">sr_CS</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="sr-cs" lang="sr-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.1.2008. 16:30</p>
            <p>28. 1. 2008. 16:30:05</p>
            <p style="margin-bottom:0;">28.1.2008. 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="sr-cs" lang="sr-cs" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Српски (Србија)</p>
            <p style="margin-bottom:0;">sr_RS</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.1.2008. 16:30</p>
            <p>28. 1. 2008. 16:30:05</p>
            <p style="margin-bottom:0;">28.1.2008. 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="sr-rs" lang="sr-rs" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="sv-fi" lang="sv-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Svenska (Finland)</p>
            <p style="margin-bottom:0;">sv_FI</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="sv-fi" lang="sv-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008-01-28 16.30</p>
            <p>28 jan. 2008 16.30.05</p>
            <p style="margin-bottom:0;">2008-01-28 16.30.05 GMT−8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="sv-fi" lang="sv-fi" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16.30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Svenska (Sverige)</p>
            <p style="margin-bottom:0;">sv_SE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008-01-28 16:30</p>
            <p>28 jan. 2008 16:30:05</p>
            <p style="margin-bottom:0;">2008-01-28 16:30:05 GMT−8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="sv-se" lang="sv-se" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="sw-ke" lang="sw-ke" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Kiswahili (Kenya)</p>
            <p style="margin-bottom:0;">sw_KE</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="sw-ke" lang="sw-ke" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 Jan 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 GMT -8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="sw-ke" lang="sw-ke" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ta-in" lang="ta-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>தமிழ் (இந்தியா)</p>
            <p style="margin-bottom:0;">ta_IN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ta-in" lang="ta-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, பிற்பகல் 4:30</p>
            <p>28 ஜன., 2008, பிற்பகல் 4:30:05</p>
            <p style="margin-bottom:0;">28/1/2008, பிற்பகல் 4:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ta-in" lang="ta-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">பிற்பகல் 4:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ta-lk" lang="ta-lk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>தமிழ் (இலங்கை)</p>
            <p style="margin-bottom:0;">ta_LK</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ta-lk" lang="ta-lk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008, 16:30</p>
            <p>28 ஜன., 2008, 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ta-lk" lang="ta-lk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="te-in" lang="te-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>తెలుగు (భారతదేశం)</p>
            <p style="margin-bottom:0;">te_IN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="te-in" lang="te-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28-01-2008 4:30 PM</p>
            <p>28 జన, 2008 4:30:05 PM</p>
            <p style="margin-bottom:0;">28-01-2008 4:30:05 PM GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="te-in" lang="te-in" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="tg-tj" lang="tg-tj" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Tajik (Tajikistan)</p>
            <p style="margin-bottom:0;">tg_TJ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="tg-tj" lang="tg-tj" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 16:30</p>
            <p>28 Jan 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="tg-tj" lang="tg-tj" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="th-th" lang="th-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>ไทย (ไทย)</p>
            <p style="margin-bottom:0;">th_TH</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="th-th" lang="th-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2551 16:30</p>
            <p>28 ม.ค. 2551 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2551 16 นาฬิกา 30 นาที 05 วินาที GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="th-th" lang="th-th" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ti-et" lang="ti-et" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Tigrinya (Ethiopia)</p>
            <p style="margin-bottom:0;">ti_ET</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ti-et" lang="ti-et" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 4:30 PM</p>
            <p>28 Jan 2008 4:30:05 PM</p>
            <p style="margin-bottom:0;">28/01/2008 4:30:05 PM GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ti-et" lang="ti-et" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="tl-ph" lang="tl-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Tagalog (Pilipinas)</p>
            <p style="margin-bottom:0;">tl_PH</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="tl-ph" lang="tl-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008, 4:30 PM</p>
            <p>Ene 28, 2008, 4:30:05 PM</p>
            <p style="margin-bottom:0;">1/28/2008, 4:30:05 PM GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="tl-ph" lang="tl-ph" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Türkçe (Türkiye)</p>
            <p style="margin-bottom:0;">tr_TR</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008 16:30</p>
            <p>28 Oca 2008 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="tr-tr" lang="tr-tr" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Українська (Україна)</p>
            <p style="margin-bottom:0;">uk_UA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28.01.2008, 16:30</p>
            <p>28 січ. 2008 р., 16:30:05</p>
            <p style="margin-bottom:0;">28.01.2008, 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="uk-ua" lang="uk-ua" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="ur-pk" lang="ur-pk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>اردو (پاکستان)</p>
            <p style="margin-bottom:0;">ur_PK</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="ur-pk" lang="ur-pk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008 4:30 PM</p>
            <p>28 جنوری، 2008 4:30:05 PM</p>
            <p style="margin-bottom:0;">28/1/2008 4:30:05 PM GMT -8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="ur-pk" lang="ur-pk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">4:30 PM</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Tiếng Việt (Việt Nam)</p>
            <p style="margin-bottom:0;">vi_VN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>16:30, 28/01/2008</p>
            <p>16:30:05, 28 thg 1, 2008</p>
            <p style="margin-bottom:0;">16:30:05 PST, 28/01/2008</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="vi-vn" lang="vi-vn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="xh-za" lang="xh-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>IsiXhosa (eMzantsi Afrika)</p>
            <p style="margin-bottom:0;">xh_ZA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="xh-za" lang="xh-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008-01-28 16:30</p>
            <p>2008 Jan 28 16:30:05</p>
            <p style="margin-bottom:0;">2008-01-28 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="xh-za" lang="xh-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="yo-bj" lang="yo-bj" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>Yoruba (Benin)</p>
            <p style="margin-bottom:0;">yo_BJ</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="yo-bj" lang="yo-bj" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008 16:30</p>
            <p>28 01 2008 16:30:05</p>
            <p style="margin-bottom:0;">28/1/2008 16:30:05 WAT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="yo-bj" lang="yo-bj" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>中文（中国）</p>
            <p style="margin-bottom:0;">zh_CN</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008/1/28 16:30</p>
            <p>2008年1月28日 16:30:05</p>
            <p style="margin-bottom:0;">2008/1/28 GMT-8 16:30:05</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="zh-cn" lang="zh-cn" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="zh-hk" lang="zh-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>中文（中國香港特別行政區）</p>
            <p style="margin-bottom:0;">zh_HK</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="zh-hk" lang="zh-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008 下午4:30</p>
            <p>2008年1月28日 下午4:30:05</p>
            <p style="margin-bottom:0;">28/1/2008 下午4:30:05 [PST]</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="zh-hk" lang="zh-hk" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">下午4:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="zh-mo" lang="zh-mo" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>中文（中國澳門特別行政區）</p>
            <p style="margin-bottom:0;">zh_MO</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="zh-mo" lang="zh-mo" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/1/2008 下午4:30</p>
            <p>2008年1月28日 下午4:30:05</p>
            <p style="margin-bottom:0;">28/1/2008 下午4:30:05 [PST]</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="zh-mo" lang="zh-mo" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">下午4:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="zh-my" lang="zh-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>中文（马来西亚）</p>
            <p style="margin-bottom:0;">zh_MY</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="zh-my" lang="zh-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008/1/28 下午4:30</p>
            <p>2008年1月28日 下午4:30:05</p>
            <p style="margin-bottom:0;">2008/1/28 GMT-8 下午4:30:05</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="zh-my" lang="zh-my" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">下午4:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Monday – Sunday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>中文（新加坡）</p>
            <p style="margin-bottom:0;">zh_SG</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>28/01/2008 下午4:30</p>
            <p>2008年1月28日 下午4:30:05</p>
            <p style="margin-bottom:0;">28/01/2008 GMT-8 下午4:30:05</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="zh-sg" lang="zh-sg" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">下午4:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>中文（台灣）</p>
            <p style="margin-bottom:0;">zh_TW</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>2008/1/28 下午4:30</p>
            <p>2008年1月28日 下午4:30:05</p>
            <p style="margin-bottom:0;">2008/1/28 下午4:30:05 [PST]</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="zh-tw" lang="zh-tw" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">下午4:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
        <tr class="">
          <td data-label="LOCALE NAME AND CODE" xml:lang="zu-za" lang="zu-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e111 ">
            <p>IsiZulu (iNingizimu Afrika)</p>
            <p style="margin-bottom:0;">zu_ZA</p>
          </td>

          <td data-label="DATE AND TIME FORMATS" xml:lang="zu-za" lang="zu-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e114 ">
            <p>1/28/2008 16:30</p>
            <p>Jan 28, 2008 16:30:05</p>
            <p style="margin-bottom:0;">1/28/2008 16:30:05 GMT-8</p>
          </td>

          <td data-label="TIME FORMAT" xml:lang="zu-za" lang="zu-za" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e117 ">16:30</td>

          <td data-label="WEEK" class="slds-cell-wrap" style="vertical-align:top;" headers="d138946e120 ">Sunday – Saturday</td>

        </tr>
      </tbody>
    </table>
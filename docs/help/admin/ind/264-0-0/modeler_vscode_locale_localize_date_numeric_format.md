---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f4e1676c1159953be89211dd1a9c3d6d33035d9f496908bfa1c844573758bdc
title: Localize Date, Time, and Numbers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_locale_localize_date_numeric_format.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_locale_localize_date_numeric_format.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf874c2ea5f2a61d77375ab7d46c0e2fbd5aa37d31eb22cf4d61da724b045a6e
description: Configure locale contracts to show date, time, dateTime, suffix for day and year values, and decimal formats in the language set up in the Consumer Goods mobile app.
products:
  - Consumer Goods
release: "264"
---
# Localize Date, Time, and Numbers

Configure locale contracts to show date, time, dateTime, suffix for day and year values, and decimal formats in the language set up in the Consumer Goods mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56733e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e38 ">To customize locale contracts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e38 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

Locales determine the date, time, and numeric formats based on the user language setting. You can define the date and time formats by configuring the locale contracts of a user language. Salesforce ships locale contracts for the supported languages in the design contracts package every release.

- Decimal
- Time
- Date
- DateTime

1. Download the DesignContracts.<version\>.pack zip from Salesforce and extract the zip’s contents. The package contains the DesignContracts\_Locales.<version\>.signed and DesignContracts.<version\>.signed zip files.
2. Extract the DesignContracts\_Locales.<version\>.signed.zip and then open the src/Locale folder.
3. Copy the locale contract for your preferred language to the src/Locale folder in your Modeler workspace. For example, de.locale.xml.
4. Add this Localizations code snippet to the locale contract in this specific order.
    
    ```
    <Localizations>
     <DateFormats>
       <Date value="MM/DD/YYYY"/>
       <ShortDate value="MMM ddd"/>
       <DateTime value="MM/DD/YYYY HH:mm"/>
       <Time value="HH:mm"/>
       <CustomDate value="<any_date_format>"/>
       <PickerDaySuffix value=""/>
       <PickerYearSuffix value=""/> 
     </DateFormats>
     <NumberFormats>
       <DecimalSeparator value="."/>
       <ThousandSeparator value=","/>
     </NumberFormats>
    </Localizations>
    ```
5. To define the date, time and number format for a locale, configure the Localizations code snippet.
    - Use `CustomDate` to define a custom date format on the Welcome card of a cockpit page. If a custom date format isn’t specified, then the date value appears in ddd, MMM D format on the Welcome card. For example, Tue, Jan 17. If you use a long date format in `CustomDate`, alignment issues may occur on the Welcome card. Developers are responsible for addressing this issue.
    - To localize the day and year values, define the `PickerDaySuffix` and `PickerYearSuffix` attributes.
6. Ensure that the nodes within the locale contract adhere to this specific order.
    
    ```
    <Locale language="de" languageCode="de">
      <Localizations></Localizations>
      <Translations></Translations>
      <Images></Images>
    </Locale>
    ```
7. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

Here’s the de.locale contract with the custom date and time format definition.

```
<Locale language="de" languageCode="de">
  <Localizations>
 <DateFormats>
   <Date value="m/d/Y"/>
   <DateTime value="m/d/Y H:i"/>
   <Time value="H:i"/>
   <CustomDate value="MM/DD"/>
</DateFormats>
 <NumberFormats>
   <DecimalSeparator value="."/>
   <ThousandSeparator value=","/>
 </NumberFormats>
  </Localizations>
  <Translations>
    <Framework>
      <Label id="Yes" text="Ja" translationStatus="7" />
      <Label id="No" text="Nein" translationStatus="7" />
      <Label id="Cancel" text="Abbrechen" translationStatus="7" />
....#entries skipped for brevity#
    </Framework>
  </Translations>
</Locale>
```

In this sample snippet from a Japanese locale, the day and year are suffixed with additional characters. The suffix after the month value comes from the locale.

```
<Localizations>
    <DateFormats>
      <Date value="MM月 DD日 YYYY年"/>
      <ShortDate value="MM月 DD日"/>
      <DateTime value="MM月 DD日 YYYY HH:mm"/>
      <Time value="HH:mm"/>
      <PickerDaySuffix value="日"/>
      <PickerYearSuffix value="年"/>
    </DateFormats>
</Localizations>
```

Here are the different date and time format strings supported in the Consumer Goods Cloud offline mobile app.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56733e202">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56733e204">Token</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56733e207">Format</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d56733e202 ">Month</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">M</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1 2 ... 11 12</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">Mo</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1st 2nd ... 11th 12th</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">MM</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">01 02 ... 11 12</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">MMM</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">Jan Feb ... Nov Dec</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">MMMM</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">January February ... November December</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d56733e202 ">Quarter</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">Q</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1 2 3 4</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">Qo</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1st 2nd 3rd 4th</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d56733e202 ">Day of Month</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">D</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1 2 ... 30 31</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">Do</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1st 2nd ... 30th 31st</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">DD</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">01 02 ... 30 31</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d56733e202 ">Day of Year</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">DDD</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1 2 ... 364 365</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">DDDo</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1st 2nd ... 364th 365th</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">DDDD</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">001 002 ... 364 365</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e202 ">Day of Week (locale)</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">e</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">0 1 ... 5 6</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e202 ">Day of Week (ISO)</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">E</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1 2 ... 6 7</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d56733e202 ">Week of Year</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">w</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1 2 ... 52 53</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">wo</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1st 2nd ... 52nd 53rd</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">ww</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">01 02 ... 52 53</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d56733e202 ">Week of Year (ISO)</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">W</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1 2 ... 52 53</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">Wo</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1st 2nd ... 52nd 53rd</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">WW</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">01 02 ... 52 53</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d56733e202 ">Year</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">YY</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">70 71 ... 29 30</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">YYYY</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1970 1971 ... 2029 2030</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">Y</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">
              <p>1970 1971 ... 9999 +10000 +10001 </p>
              <p style="margin-bottom:0;">This complies with the ISO 8601 standard for dates
                past the year 9999.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d56733e202 ">Week Year</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">99</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">70 71 ... 29 30</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">gggg</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1970 1971 ... 2029 2030</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d56733e202 ">Week Year (ISO)</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">GG</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">70 71 ... 29 30</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">GGGG</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1970 1971 ... 2029 2030</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d56733e202 ">AM/PM</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">A</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">AM PM</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">a</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">am pm</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d56733e202 ">Hour</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">H</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">0 1 ... 22 23</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">HH</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">00 01 ... 22 23</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">h</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1 2 ... 11 12</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">hh</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">01 02 ... 11 12</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">k</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1 2 ... 23 24</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">kk</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">01 02 ... 23 24</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d56733e202 ">Minute</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">m</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">0 1 ... 58 59</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">mm</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">00 01 ... 58 59</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d56733e202 ">Second</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">s</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">0 1 ... 58 59</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">ss</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">00 01 ... 58 59</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d56733e202 ">Fractional Second</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">S</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">0 1 ... 8 9</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">SS</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">00 01 ... 98 99</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">SSS</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">000 001 ... 998 999</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">SSSS ... SSSSSSSSS</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">000[0..] 001[0..] ... 998[0..] 999[0..]</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d56733e202 ">Time zone</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">z or zz</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">EST CST ... MST PST</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">Z</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">-07:00 -06:00 ... +06:00 +07:00</td>

          </tr>
          <tr class="">
            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">ZZ</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">-0700 -0600 ... +0600 +0700</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e202 ">Unix Timestamp</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">X</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1360013296</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e202 ">Unix Millisecond Timestamp</td>

            <td data-label="Token" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e204 ">x</td>

            <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d56733e207 ">1360013296123</td>

          </tr>
        </tbody>
      </table>
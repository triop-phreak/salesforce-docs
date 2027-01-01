---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a29e82191adf9589371d37af8e403f956c87d132daae5608ca86854277cf734f
title: Translate Custom Labels for Date and Time Components (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_translate_custom_labels_for_date_and_time_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_translate_custom_labels_for_date_and_time_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 875694635ad23c77a49ee6247aaae3847c72dd5f1e3ca3fcb9fc250f6706adf2
description: For the managed package runtime, define custom label translations for date and time pickers using JSON strings and Omniscript custom labels. For example, if a Spanish translation is defined, the date picker displays Spanish translations for the months and days of the week.
products:
  - Omnistudio
release: "264"
---
# Translate Custom Labels for Date and Time Components (Managed Package)

For the managed package runtime, define custom label translations for date and time pickers using JSON strings and Omniscript custom labels. For example, if a Spanish translation is defined, the date picker displays Spanish translations for the months and days of the week.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Learn how to translate custom labels in Salesforce. See [Translating Custom Labels](https://help.salesforce.com/articleView?id=cl_translate_edit.htm&language=en_US).

1. Go to [Day.js](https://day.js.org/docs/en/i18n/i18n), click **List of supported locales**, and choose a language file.
2. In the language's JavaScript file, within the `locale` object, copy the outer braces and everything in between.
    
    For example, in the es-us.js file, copy the highlighted text:
    
    ```
    // Spanish (United States) [es-us]
    import dayjs from 'dayjs'
    
    const locale = {
      name: 'es-us',
      weekdays: 'domingo_lunes_martes_miércoles_jueves_viernes_sábado'.split('_'),
      weekdaysShort: 'dom._lun._mar._mié._jue._vie._sáb.'.split('_'),
      weekdaysMin: 'do_lu_ma_mi_ju_vi_sá'.split('_'),
      months: 'enero_febrero_marzo_abril_mayo_junio_julio_agosto_septiembre_octubre_​noviembre_diciembre'.split('_'),
      monthsShort: 'ene_feb_mar_abr_may_jun_jul_ago_sep_oct_nov_dic'.split('_'),
      relativeTime: {
        future: 'en %s',
        past: 'hace %s',
        s: 'unos segundos',
        m: 'un minuto',
        mm: '%d minutos',
        h: 'una hora',
        hh: '%d horas',
        d: 'un día',
        dd: '%d días',
        M: 'un mes',
        MM: '%d meses',
        y: 'un año',
        yy: '%d años'
      },
      ordinal: n => `${n}º`,
      formats: {
        LT: 'h:mm A',
        LTS: 'h:mm:ss A',
        L: 'MM/DD/YYYY',
        LL: 'D [de] MMMM [de] YYYY',
        LLL: 'D [de] MMMM [de] YYYY h:mm A',
        LLLL: 'dddd, D [de] MMMM [de] YYYY h:mm A'
      }
    }
    
    dayjs.locale(locale, null, true)
    
    export default locale
    ```
3. Paste the JavaScript code you copied into a JavaScript-to-JSON converter such as [https://www.convertsimple.com/convert-javascript-to-json/](https://www.convertsimple.com/convert-javascript-to-json/), and convert it.
    
    The converted JSON code looks like this:
    
    ```
    {
      "name": "es-us",
      "weekdays": [
        "domingo",
        "lunes",
        "martes",
        "miércoles",
        "jueves",
        "viernes",
        "sábado"
      ],
      "weekdaysShort": [
        "dom.",
        "lun.",
        "mar.",
        "mié.",
        "jue.",
        "vie.",
        "sáb."
      ],
      "weekdaysMin": [
        "do",
        "lu",
        "ma",
        "mi",
        "ju",
        "vi",
        "sá"
      ],
      "months": [
        "enero",
        "febrero",
        "marzo",
        "abril",
        "mayo",
        "junio",
        "julio",
        "agosto",
        "septiembre",
        "octubre",
        "noviembre",
        "diciembre"
      ],
      "monthsShort": [
        "ene",
        "feb",
        "mar",
        "abr",
        "may",
        "jun",
        "jul",
        "ago",
        "sep",
        "oct",
        "nov",
        "dic"
      ],
      "relativeTime": {
        "future": "en %s",
        "past": "hace %s",
        "s": "unos segundos",
        "m": "un minuto",
        "mm": "%d minutos",
        "h": "una hora",
        "hh": "%d horas",
        "d": "un día",
        "dd": "%d días",
        "M": "un mes",
        "MM": "%d meses",
        "y": "un año",
        "yy": "%d años"
      },
      "formats": {
        "LT": "h:mm A",
        "LTS": "h:mm:ss A",
        "L": "MM/DD/YYYY",
        "LL": "D [de] MMMM [de] YYYY",
        "LLL": "D [de] MMMM [de] YYYY h:mm A",
        "LLLL": "dddd, D [de] MMMM [de] YYYY h:mm A"
      }
    }
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note Some JavaScript-to-JSON converters don't support functions such as `relativeTimeFormatter`. If a locale uses `relativeTimeFormatter`, either remove the `relativeTime` key and everything within its braces, or add values for `mm`, `hh`, and so on. Or if you're familiar with JavaScript, you can run the .js file, run the `JSON.stringify(locale)` command, and skip the next step.
4. Remove line breaks and extra white space using a JSON formatter with a Compact JSON or Minify JSON feature, such as [https://jsoneditoronline.org/](https://jsoneditoronline.org/).
    
    The compacted JSON code looks like this:
    
    ```
    {"name": "es-us", "weekdays": ["domingo", "lunes", "martes", 
    "miércoles", "jueves", "viernes", "sábado"], "weekdaysShort": ["dom.", 
    "lun.", "mar.", "mié.", "jue.", "vie.", "sáb."], "weekdaysMin": ["do", 
    "lu", "ma", "mi", "ju", "vi", "sá"], "months": ["enero", "febrero", 
    "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", 
    "octubre", "noviembre", "diciembre"], "monthsShort": ["ene", "feb", 
    "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"], 
    "relativeTime": {"future": "en %s", "past": "hace %s", "s": 
    "unos segundos", "m": "un minuto", "mm": "%d minutos", "h": "una hora", 
    "hh": "%d horas", "d": "un día", "dd": "%d días", "M": "un mes", "MM": 
    "%d meses", "y": "un año", "yy": "%d años"}, "formats": {"LT": "h:mm A", 
    "LTS": "h:mm:ss A", "L": "MM/DD/YYYY", "LL": "D [de] MMMM [de] YYYY", 
    "LLL": "D [de] MMMM [de] YYYY h:mm A", 
    "LLLL": "dddd, D [de] MMMM [de] YYYY h:mm A"}}
    ```
    
    (A few line breaks have been added to wrap the text in this Guide.)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Custom labels accept valid JSON strings only.
5. Copy the compacted JSON code.
6. In Setup, go to **Custom Labels**, and open a custom label that meets your requirements.
    
    The following custom labels are recommended:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d309661e188">
                  <p style="margin-bottom:0;">Custom Label</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d309661e194">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d309661e188 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">cmpDayJsLocaleFormats</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d309661e194 ">
                  <p style="margin-bottom:0;">Applies translations to LWC date components and Omniscript date
                    elements. The cmpDayJsLocaleFormats label doesn’t apply
                    translations to Omniscripts if the OmniDayJSLocaleFormats label has
                    translations defined.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d309661e188 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">OmniDayJsLocaleFormats</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d309661e194 ">
                  <p style="margin-bottom:0;">Applies translations to Omniscript date and time elements only.
                    Overrides the cmpDayJsLocaleFormats label in Omniscripts if both
                    custom labels have translations defined.</p>
                </td>

              </tr>
            </tbody>
          </table>
7. In the custom label, click **New** to add a translation.
8. Select the **Language**.
9. In the **Translation** field, paste in the compacted JSON code.
10. Click **Save**.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owc_locale_result.png)
11. Open an Omniscript that includes a Date or Date/Time element, go to Preview, select the language, and open the date picker.
    
    If you've followed the example and selected Spanish, the date picker displays Spanish translations for the months and days of the week.
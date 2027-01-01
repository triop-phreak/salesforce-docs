---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c19e405a80ce9ea85e330b94b4dab54ce32010b4e41f7d5061681eb373e4ab7
title: Relative Date Filter Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/filter_dates_relative.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.filter_dates_relative.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 592f28733ec9d687438b73c73627b893f3a9c52b28dfe1733177316309b02abb
description: Relative date filters let you filter on date fields using easy-to-understand, human-speech-inspired syntax.
products:
  - Cross Cloud
release: "264"
---
# Relative Date Filter Reference

Relative date filters let you filter on date fields using easy-to-understand, human-speech-inspired syntax.

For example, instead of filtering on `Close Date greater than Jan 1, 2017`, filter using a relative date: `Close Date equals this year`.

For Enterprise, Unlimited, Performance, Professional, and Developer Editions, the week is defined by the Locale dropdown list on your personal information page. For Contact Manager, Group, and Personal Editions, the week is defined by the Locale setting in the company profile. For example, when the locale is US English, a week runs Sunday to Saturday, whereas with UK English, a week spans Monday to Sunday.

Capitalization doesn't matter in relative date filter operators. THIS YEAR works, as do This Year and this year.

- Standard filters and custom field filters interpret relative date filters that begin with NEXT _n_ DAYS - differently. Standard date filters return records that are time-stamped on the day that the report is run continuing for _n_ days. Custom field filters return records time-stamped on the day after the day the report is run continuing for _n_ days.
    
    For example, say that your opportunity report's standard date filter is CLOSE DATE equals NEXT 5 DAYS and you run it on October 24. The report returns opportunities that close sometime between October 24 through October 28.
    
    Say that your opportunity report has a custom field filter (instead of a standard date filter) for CLOSE DATE equals NEXT 5 DAYS and you run it on October 24. The report returns opportunities that close sometime between October 25 through October 29.
- The drill down option for reports in Lightning Experience works only if the date field is grouped by any of the options available in the list of relative date filters in the following table. For example, if the date field on the report is grouped by Fiscal Period or Fiscal Week, you cannot drill down in the report.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:38.70967741935484%">
          <col style="width:61.29032258064516%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27719e90">Relative Date Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27719e93">Range</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">YESTERDAY</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the day before the current day and continues
              for 24 hours.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">
              <span id="filter_dates_relative__Today"><a name="filter_dates_relative__Today"><!-- --></a>TODAY</span>
            </td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <span id="filter_dates_relative__TodayDef"><a name="filter_dates_relative__TodayDef"><!-- --></a>Starts at 12:00:00 AM on the current day and
                continues for 24 hours.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">TOMORROW</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM. on the day after the current day and continues
              for 24 hours.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">LAST WEEK</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the week before the current
              week and continues for seven days. </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">THIS WEEK</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the current week and
              continues for seven days. </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">NEXT WEEK</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the week after the current
              week and continues for seven days. </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">
              <span id="filter_dates_relative__LastnWeeksTerm"><a name="filter_dates_relative__LastnWeeksTerm"><!-- --></a>LAST <em>n</em> WEEKS</span>
            </td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <span id="filter_dates_relative__LastnWeeksDef"><a name="filter_dates_relative__LastnWeeksDef"><!-- --></a>Starts at 12:00:00 AM on the first day of the
                week that started <em>n</em> weeks before the current week, and
                continues up to 11:59 PM on the last day of the week before the
                current week.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">
              <span id="filter_dates_relative__NextnWeeksTerm"><a name="filter_dates_relative__NextnWeeksTerm"><!-- --></a>NEXT <em>n</em> WEEKS</span>
            </td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <span id="filter_dates_relative__NextnWeeksDef"><a name="filter_dates_relative__NextnWeeksDef"><!-- --></a>Starts at 12:00:00 AM on the first day of the
                week after the current week and continues for <em>n</em> times seven
                days. </span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">
              <span id="filter_dates_relative__nWeeksAgoTerm"><a name="filter_dates_relative__nWeeksAgoTerm"><!-- --></a><em>n</em> WEEKS AGO</span>
            </td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <span id="filter_dates_relative__nWeeksAgoDef"><a name="filter_dates_relative__nWeeksAgoDef"><!-- --></a>Starts at 12:00:00 AM on the first day of the
                week that started <em>n</em> weeks before the start of the current
                week and continues for seven days. </span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">
              <span id="filter_dates_relative__LastMonth"><a name="filter_dates_relative__LastMonth"><!-- --></a>LAST MONTH</span>
            </td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <span id="filter_dates_relative__LastMonthDef"><a name="filter_dates_relative__LastMonthDef"><!-- --></a>Starts at 12:00:00 AM on the first day of the
                month before the current month and continues for all the days of
                that month.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">THIS MONTH</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the current month and
              continues for all the days of that month.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">
              <span id="filter_dates_relative__NextnMonthsTerm"><a name="filter_dates_relative__NextnMonthsTerm"><!-- --></a>NEXT <em>n</em> MONTHS</span>
            </td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <span id="filter_dates_relative__NextnMonthsDef"><a name="filter_dates_relative__NextnMonthsDef"><!-- --></a>Starts at 12:00:00 AM on the first day of the
                month after the current month and continues until the end of the
                <em>n</em>th month.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">
              <span id="filter_dates_relative__LastnDaysTerm"><a name="filter_dates_relative__LastnDaysTerm"><!-- --></a>LAST <em>n</em> MONTHS</span>
            </td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <span id="filter_dates_relative__LastnDaysDef"><a name="filter_dates_relative__LastnDaysDef"><!-- --></a>Starts at 12:00:00 AM on the first day of the
                month that started <em>n</em> months before the current month and
                continues up to 11:59 PM on the last day of the month before the
                current month.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">
              <span id="filter_dates_relative__nMonthsAgoTerm"><a name="filter_dates_relative__nMonthsAgoTerm"><!-- --></a><em>n</em> MONTHS AGO</span>
            </td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <span id="filter_dates_relative__nMonthsAgoDef"><a name="filter_dates_relative__nMonthsAgoDef"><!-- --></a>Starts at 12:00:00 AM on the first day of the
                month that started <em>n</em> months before the start of the current
                month and continues for all the days of that month.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">NEXT MONTH</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the month after the current
              month and continues for all the days of that month.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">
              <span id="filter_dates_relative__LastNDays"><a name="filter_dates_relative__LastNDays"><!-- --></a>LAST <var>n</var> DAYS</span>
            </td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <span id="filter_dates_relative__LastNDaysDef"><a name="filter_dates_relative__LastNDaysDef"><!-- --></a>Starts at 12:00:00 AM <var>n</var> days
                before the current day and continues up to the current second. (The
                range includes today. Using this date value includes records from
                <var>n + 1</var> days ago up to the current day.) In
                standard filters, <em>n</em> can be 7, 30, 60, 90, or
                120.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">NEXT <var>n</var> DAYS</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <p>For standard date filters, starts at 12:00:00 AM on the day that the
                report is run and continues for <var>n</var> days. (The range
                includes today.) In standard filters, <em>n</em> can be 7, 30, 60, 90, or
                120.</p>
              <p style="margin-bottom:0;">For custom field filters, starts at 12:00:00 AM on the next
                day and continues for the next <var>n</var> days. (The range
                does not include today.) </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">
              <span id="filter_dates_relative__nDaysAgoTerm"><a name="filter_dates_relative__nDaysAgoTerm"><!-- --></a><em>n</em> DAYS AGO</span>
            </td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <span id="filter_dates_relative__nDaysAgoDef"><a name="filter_dates_relative__nDaysAgoDef"><!-- --></a>Starts at 12:00:00 AM on the day <em>n</em> days
                before the current day and continues for 24 hours. (The range does
                not include today.)</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">LAST QUARTER</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the calendar quarter before
              the current calendar quarter and continues to the end of that
              quarter.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">THIS QUARTER</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the current calendar
              quarter and continues to the end of the quarter.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">NEXT QUARTER</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the calendar quarter after
              the current calendar quarter and continues to the end of that
              quarter.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">LAST <var>n</var> QUARTERS</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the calendar quarter
              <var>n</var> quarters ago and continues to the end of the
              calendar quarter before the current quarter. (The range does not include
              the current quarter.)
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">NEXT <var>n</var> QUARTERS</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the calendar quarter after
              the current quarter and continues to the end of the calendar quarter
              <var>n</var> quarters in the future. (The range does not
              include the current quarter.)
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">
              <span id="filter_dates_relative__nQuartersAgoTerm"><a name="filter_dates_relative__nQuartersAgoTerm"><!-- --></a><em>n</em> QUARTERS AGO</span>
            </td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <span id="filter_dates_relative__nQuartersAgoDef"><a name="filter_dates_relative__nQuartersAgoDef"><!-- --></a>Starts at 12:00:00 AM on the first day of
                the calendar quarter <var>n</var> quarters before the
                current calendar quarter and continues to the end of that
                quarter.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">LAST YEAR</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on January 1 of the year before the current
              year and continues through the end of December 31 of that year.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">THIS YEAR</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on January 1 of the current year and continues
              through the end of December 31 of the current year.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">NEXT YEAR</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on January 1 of the year after the current year
              and continues through the end of December 31 of that year.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">
              <span id="filter_dates_relative__nYearsAgoTerm"><a name="filter_dates_relative__nYearsAgoTerm"><!-- --></a><em>n</em> YEARS AGO</span>
            </td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <span id="filter_dates_relative__nYearsAgoDef"><a name="filter_dates_relative__nYearsAgoDef"><!-- --></a>Starts at 12:00:00 AM on January 1 of the
                calendar year <em>n</em> years before the current calendar year and
                continues through the end of December 31 of that year.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">LAST <var>n</var> YEARS</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 am on January 1, <var>n+1</var> years ago.
              The range ends on December 31 of the year before the current
              year.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">NEXT <var>n</var> YEARS</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on January 1 of the year after the current year
              and continues through the end of December 31 of the
              <var>n</var>th year.
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">LAST FISCAL QUARTER</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <p>Starts at 12:00:00 AM on the first day of the fiscal quarter before
                the current fiscal quarter and continues through the last day of
                that fiscal quarter. The fiscal quarter is defined on the Fiscal
                Year page in Setup. </p>
              <p style="margin-bottom:0;">None of the FISCAL literal date values are
                supported when creating mobile custom views.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">THIS FISCAL QUARTER</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the current fiscal quarter
              and continues through the end of the last day of the current fiscal
              quarter. The fiscal quarter is defined on the Fiscal Year page in
              Setup.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">NEXT FISCAL QUARTER</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the fiscal quarter after
              the current fiscal quarter and continues through the last day of that
              fiscal quarter. (The range does not include the current quarter.) The
              fiscal quarter is defined on the Fiscal Year page in Setup.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">LAST <var>n</var> FISCAL QUARTERS</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the fiscal quarter
              <var>n</var> fiscal quarters ago and continues through the
              end of the last day of the previous fiscal quarter. (The range does not
              include the current fiscal quarter.) The fiscal quarter is defined on
              the Fiscal Year page in Setup.
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">NEXT <var>n</var> FISCAL QUARTERS</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the fiscal quarter after
              the current fiscal quarter and continues through the end of the last day
              of the <var>n</var>th fiscal quarter. (The range does not
              include the current fiscal quarter.) The fiscal quarter is defined on
              the Fiscal Year page in Setup.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">
              <span id="filter_dates_relative__nFiscalQuartersAgoTerm"><a name="filter_dates_relative__nFiscalQuartersAgoTerm"><!-- --></a><em>n</em> FISCAL QUARTERS
                AGO</span>
            </td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <span id="filter_dates_relative__nFiscalQuartersAgoDef"><a name="filter_dates_relative__nFiscalQuartersAgoDef"><!-- --></a>Starts at 12:00:00 AM on the first day
                of the fiscal quarter <var>n</var> fiscal quarters before
                the current fiscal quarter and continues through the end of the last
                day of that fiscal quarter.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">LAST FISCAL YEAR</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the fiscal year before the
              current fiscal year and continues through the end of the last day of
              that fiscal year. The fiscal quarter is defined on the Fiscal Year page
              in Setup.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">THIS FISCAL YEAR</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the current fiscal year and
              continues through the end of the last day of the fiscal year. The fiscal
              quarter is defined on the Fiscal Year page in Setup.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">NEXT FISCAL YEAR</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the fiscal year after the
              current fiscal year and continues through the end of the last day of
              that fiscal year. The fiscal quarter is defined on the Fiscal Year page
              in Setup.</td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">LAST <var>n</var> FISCAL YEARS</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the fiscal year
              <var>n</var> fiscal years ago and continues through the end
              of the last day of the fiscal year before the current fiscal year. (The
              range does not include the current fiscal year.) The fiscal quarter is
              defined on the Fiscal Year page in Setup.
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">NEXT <var>n</var> FISCAL YEARS</td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">Starts at 12:00:00 AM on the first day of the fiscal year after the
              current fiscal year and continues through the end of the last day of the
              <var>n</var>th fiscal year. (The range does not include the
              current fiscal year.) The fiscal quarter is defined on the Fiscal Year
              page in Setup.
            </td>

          </tr>
          <tr class="">
            <td data-label="Relative Date Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e90 ">
              <span id="filter_dates_relative__nFiscalYearsAgoTerm"><a name="filter_dates_relative__nFiscalYearsAgoTerm"><!-- --></a><em>n</em> FISCAL YEARS AGO</span>
            </td>

            <td data-label="Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d27719e93 ">
              <span id="filter_dates_relative__nFiscalYearsAgoDef"><a name="filter_dates_relative__nFiscalYearsAgoDef"><!-- --></a>Starts at 12:00:00 AM on the first day of
                the fiscal year <var>n</var> fiscal years ago and continues
                through the end of the last day of that fiscal year.</span>
            </td>

          </tr>
        </tbody>
      </table>
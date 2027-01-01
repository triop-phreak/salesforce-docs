---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec7cc95bc10044e14571e69a35d5908163da34dcb1daa65afa28625d79f81851
title: Tips for Working with Date and Date/Time Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/tips_for_using_date_datetime_formula_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.tips_for_using_date_datetime_formula_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ec72d90c6e2671093b666208031bf3270efb0f7213dfaf3da08fbbf4da61176
description: Use these tips to avoid unexpected results in Date and Date/Time calculations. Learn about data type compatibility, calculating durations and intervals, handling fractional day values, and staying within valid year ranges.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Tips for Working with Date and Date/Time Formulas

Use these tips to avoid unexpected results in Date and Date/Time calculations. Learn about data type compatibility, calculating durations and intervals, handling fractional day values, and staying within valid year ranges.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- Dates and Times are always calculated by using the user’s time zone.
- Don’t use Date and Date/Time fields interchangeably. The name alone doesn’t always indicate when a field is a Date or Date/Time. For example, Created Date and Last Modified Date are Date/Time fields whereas Last Activity Date is a Date field. Use the DATEVALUE function to convert a Date/Time field into a Date field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note The Created Date and Last Modified Date fields show only the date, not the date and and the time.
- Use addition and subtraction operators with Date or Date/Time fields to calculate duration. For example, subtract a date from another date to calculate the number of days between the two. Likewise, you can subtract the Date/Time from another Date/Time to get the number of days between the two as a number. See `NOW()` or `TODAY()` for suggested use.
- Use addition and subtraction operators with numbers to return another Date or Date/Time. For example, `{!CreatedDate} + 5` calculates the date and time 5 days after a record’s creation date. The expression returns the same data type as the one given. A Date field plus or minus a number returns a date, and a Date/Time field plus or minus a number returns a Date/Time.
- When calculating dates that use fractions, Salesforce ignores any numbers beyond the decimal. For example:
    
    `TODAY() + 0.7` is the same as `TODAY() + 0`, which is today’s date.
    
    `TODAY() + 1.7` is the same as `TODAY() + 1`, which is tomorrow’s date.
    
    `TODAY() + (-1.8)` is the same as `TODAY() + (-1)`, which is yesterday’s date.
- To calculate the value of two fractions first, group them within parentheses. For example:
    
    `TODAY() + 0.5 + 0.5` is the same as `TODAY() + 0 + 0`, which is today’s date.
    
    `TODAY() + (0.5+0.5)` is the same as `TODAY() + 1`, which is tomorrow’s date.
- Years can’t be zero and requires a value between -4713 and 9999.

#### See Also

- [Tips for Working with Activity Fields in Formulas](https://help.salesforce.com/s/articleView?id=platform.tips_for_using_activity_formula_fields.htm&release=264.0.0&type=5 "Get tips for creating accurate activity formulas by distinguishing between tasks and events. Plus, find guidance on handling activity-specific fields and correctly referencing polymorphic relationships like Who and What.")
- [Tips for Building Formulas](https://help.salesforce.com/s/articleView?id=platform.tips_on_building_formulas.htm&release=264.0.0&type=5 "Extend your Salesforce data with powerful formula logic. Access a collection of tips for using specific data types in your formulas, including dates, numbers, text, picklists, and record types.")
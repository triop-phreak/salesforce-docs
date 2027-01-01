---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1afd229ac2a95c29da298515ac8af66795e211f99849fe59ee85038de799abc8
title: Read Cohort Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_report_cohort_read.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_report_cohort_read.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 818aa2ae1c4b36759909769d2d1e6a410793b9c0cdd334b5688a18f1a239d167
description: Cohort reports give quick visual cues about a cohort’s pattern. Use the report to group visitors by different time periods, so you can view the data from different perspectives.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Read Cohort Reports

Cohort reports give quick visual cues about a cohort’s pattern. Use the report to group visitors by different time periods, so you can view the data from different perspectives.

## Example Cohort Report

This example cohort report groups visitors by the week that they first visited your site in January 2018. The report shows how long it took each group to first perform the View Item activity each week.

![Example Cohort Report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_report_cohort_read.png)

This example shows the following:

- Of the 372 visitors who came to the site during the week of January 1, these percentages of visitors performed the View Item activity:
    
    - 5.9% within 7 days of their first visit.
    - 3.5% within 14 days of their first visit.
    - 1.9% within 21 days of their first visit.
    - 2.7% within 28 days of their first visit.
    - 3.0% within 35 days of their first visit.
- Of the 391 visits during the week of January 29, 1.3% of visitors completed the View Item activity within 7 days of their first visit.

## Heat Map

Cells are shaded to give a quick visual cue to the general pattern of the cohort. This shading, called a heat map, can help you draw quick conclusions without reading the numbers.

When reading Cohort reports, keep the following in mind:

- The darkest color is assigned to the cell with the largest value.
- The remaining cells are shaded on a linear scale proportional to the largest valued cell.
- Cells with 0.0% are white.
- Cohorts are a great way to see patterns of behavior. For instance, the highest percentages of visitors completed the View Item activity within a week of their first visit. Also, the cohort report indicates that small percentages of visitors typically complete the View Item activity, but more visitors completed the activity during the week of January 8.
- Consider what occurred on the site that week. Was there a new promotion during the week of January 8 that motivated visitors to complete the View Item activity? If this promotion was removed or changed the next week, it could explain why numbers returned to average for the site during the week of January 15.
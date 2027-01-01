---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9a95d26ab6c7333c979fb2b3b337b7dc8ecdfb791ede5387dbccbc3c12f9706
title: Monitoring Weekly Einstein Send Time Optimization Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_einstein_chart_esto_weekly_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_einstein_chart_esto_weekly_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c9c6c323faf3edf42a0b2f964e0bb438dccc9a77260f2c5087148d2e601cf3b
description: Visualize and analyze customer engagement over the course of a week. Using Data 360 Data Model Object (DMO) information, you can create a chart that shows Einstein Send Time Optimization scores per contact point email rather than by a unified individual. Use the information to adjust your send time parameters and align with maximum engagement send times. Access and run your Email Send Time Optimization report from Data 360 reports or Analytics in the Marketing app.
products:
  - Marketing
release: "264"
---
# Monitoring Weekly Einstein Send Time Optimization Predictions

Visualize and analyze customer engagement over the course of a week. Using Data 360 Data Model Object (DMO) information, you can create a chart that shows Einstein Send Time Optimization scores per contact point email rather than by a unified individual. Use the information to adjust your send time parameters and align with maximum engagement send times. Access and run your Email Send Time Optimization report from Data 360 reports or Analytics in the Marketing app.

   
| Field Label | Field API Name | Data Type | Description |
| --- | --- | --- | --- |
| `Organization Id` | `organizationId` | Text | The core ID for your organization. |
| `Contact Point Email Id` | `contactPointEmailId` | Text | The contact point email IDs that are represented in the time of the week number. |
| `Time of Week` | `timeOfWeek` | Number | A number from 0 through 167 that represents the best send hour for each contact point email ID, starting on Monday at midnight. For example, Monday midnight is 0, Monday 1 AM is 1, and so on, and Sunday 11 PM is 167. |
| `Created Date` | `createdDate` | DateTime | The most recent date-stamped data. |
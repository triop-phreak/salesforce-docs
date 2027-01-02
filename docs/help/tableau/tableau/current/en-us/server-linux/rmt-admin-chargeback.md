---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fcad373de2eafeb83ab39ad17248ec2bdfd0b040544f3beb119463c820f55dca
title: Chargeback Reports
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/rmt-admin-chargeback.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/rmt-admin-chargeback.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e761f07eb6e1a60bee05f825cd2cfa0ceff026f64f62967ed60b934871f7c1f
description: Use chargeback reports to show Tableau usage per project or site in RMT.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Chargeback Reports

Chargeback reports show usage on a per-project or per-site basis and are available for allowed users through the _Admin_ menu. The report is generated as a Tableau workbook using a generated extract, allowing you to modify the report or reuse the extract as needed.

The _Chargeback Overview_ worksheet shows a breakdown of various metrics based on site and/or project:

![Overview](/tableau/current/en-us/server-linux/en-us/Img/rmt-rpts-chgback_overview.png)

Overview

Dollar amounts can be customized using the total cost field, and by adjusting the cost weights for each metric.

Clicking on a project or site navigates to a customized invoice-style detail report for that project/site:

![Detail](/tableau/current/en-us/server-linux/en-us/Img/rmt-rpts-chgback_detail.png)

Detail

## Security

User access is controlled through the _Generate Chargeback Reports_ server role.

## Data Generation

Data for the chargeback report is aggregated at the daily level, with the following metrics included in the data set:

 
| Metric | Description |
| --- | --- |
| Extract File Usage | The size, in Kilobytes, of extract files is collected once per day. For the default report this is simply totaled across the time period for ratio/comparison purposes between projects/sites. |
| Extract Query Duration | The length of time, in milliseconds, that queries running against extract files ran, totaled per day. |
| Extract Refresh Task Duration | The length of time, in milliseconds, that extract refresh background tasks ran, totaled per day. |
| Query Duration | The length of time, in milliseconds, that queries ran, totaled per day. This includes both extract and non-extract queries. |
| View Request Duration | The length of time, in milliseconds, that requests to render views ran, totaled per day. This includes the duration of any data queries that blocked view rendering. |

### Who can do this

Resource Monitoring Tool Administrator or a Resource Monitoring Tool user with **Server/Environment Management** role.
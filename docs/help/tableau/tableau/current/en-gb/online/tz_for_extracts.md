---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eaca87357f861f803da1644c7873e81f680723afaf7f73e34d5a17177a498b61
title: Set the Site Time Zone for Extracts
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/online/en-gb/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0c4bd8160c669a42d8d9b217211730432c869553fda70931c6125acc90ca855
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Change Time Settings

There are two time-related configurations you might make when working with Tableau Cloud.

## Set the site time zone for extracts

The default time zone for extract-based data sources in a site is Coordinated Universal Time (UTC). Site administrators can set a different time zone.

To set the site time zone for extracts:

1. Sign in to Tableau as an administrator.
2. On the site you want to configure, click `Settings`.
3. In the `Site Time Zone for Extracts` section, select a time zone and then click `Save`.

In calculated fields, functions such as NOW() or TODAY() look at the time zone. For more information about Extracts, see [Extract Your Data](https://help.tableau.com/current/pro/desktop/en-gb/extracting_data.htm) in the Tableau Desktop help.

The timezone setting, in addition to being used for extract-based data sources, also affects internal extracts. For example, when Tableau connects to file-based data sources like text files, an extract is automatically created internally. Similarly, this happens where Tableau uses an internal extract to integrate data from different sources.

The time zone setting also affects how relative-date filter captions are rendered.

**Note:** When viewing a workbook in a browser, relative-date filter captions (e.g. “Last 7 Days”) are displayed using your local time zone. However, exported files (Download > Image or Download > PDF) are rendered on the Tableau Cloud pod, which uses the pod’s time zone. This can cause the exported filter caption to differ from your browser view by up to one day. This only affects the caption text, and your underlying data remains accurate. To maintain consistent captions across browser and exported views, use a **Range of Dates** filter with fixed start and end dates instead.

## Synchronise your computer clock with UTC

Timestamps displayed across your Tableau Cloud site are in Coordinated Universal Time (UTC) of the pod that your site is deployed to. To ensure the time on your computer matches the time used by your site, you can synchronise your computer's system clock with UTC using one of the following suggestions:

- If your computer is deployed on Amazon Web Services (AWS), you can synchronise your computer's system clock using Network Time Protocol (NTP) sources as described in the [Keeping Time With Amazon Time Sync Service](https://aws.amazon.com/blogs/aws/keeping-time-with-amazon-time-sync-service/) blog post on the AWS website.
- If your computer is deployed outside of AWS, you can synchronise your computer's system clock using one of the National Institute of Standards and Technology (NIST) time servers as described in [Set your computer clock via the Internet using tools built into the operating system](https://www.nist.gov/pml/time-and-frequency-division/time-distribution/internet-time-service-its) page on the NIST website.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4ae4810eb7cabd54f078bd854ffbebff90273f0b624c06ae338271e0351a4293
title: Exporting App Data to a CSV File
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/monitoring/export-app-data-to-csv.md
canonical_url: https://docs.mulesoft.com/monitoring/export-app-data-to-csv
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 67c54e0b3ce5013b5a81ea6f4dd14d4e1f9a80c1805fcdd8b31d02ff52ca70ef
description: Export chart data from MuleSoft Anypoint Monitoring custom dashboards to CSV for further analysis or reporting.
products:
  - Monitoring
latest: true
---
---
product: Monitoring
description: Export chart data from MuleSoft Anypoint Monitoring custom dashboards to CSV for further analysis or reporting.
keywords: MuleSoft, Anypoint Monitoring, export data, CSV export, custom dashboards, chart data, data download
---

# Exporting App Data to a CSV File

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In Anypoint Monitoring custom dashboards, you can export chart data to a CSV file. If you apply a
filter to a dashboard, the exported data includes only the data included in the filter you set, such
as a time-range filter.

1.  Log in to Anypoint Platform with a user account that has
    [permission to access Anypoint Monitoring content](https://docs.mulesoft.com/monitoring/am-permissions).

2.  Navigate to Anypoint Monitoring:

    Click **Monitoring** from the Anypoint Platform home page or from the **Runtimes** menu in the
    header.

3.  In the sidebar, click **Custom Dashboards**.

4.  Select the application for which to download the data.

5.  Specify the time range for the data to download.

6.  In the chart that contains the data to download, click the
    ![](/mulesoft/current/en-us/monitoring/_images/more-menu-vert-ellipsis.png) (**More menu**), and select **Export CSV**.

7.  In the **Export CSV** dialog, specify the way to format the data.

    - In **Mode**, select the format for the data:

      - **Series as rows** formats the data in rows in the CSV file.

      - **Series as columns** formats the data as columns in the CSV file.

    - In **Date Time Format**, enter the values to specify the date format, for example:
      `YYYY-MM-DDTHH:mm:ssZ`

    - Determine whether to use **Excel CSV dialect** (enabled by default).

8.  Click **Export**.

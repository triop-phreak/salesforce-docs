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
    [permission to access Anypoint Monitoring content](am-permissions).

2.  Navigate to Anypoint Monitoring:

    Click **Monitoring** from the Anypoint Platform home page or from the **Runtimes** menu in the
    header.

3.  In the sidebar, click **Custom Dashboards**.

4.  Select the application for which to download the data.

5.  Specify the time range for the data to download.

6.  In the chart that contains the data to download, click the
    ![](_images/more-menu-vert-ellipsis.png) (**More menu**), and select **Export CSV**.

7.  In the **Export CSV** dialog, specify the way to format the data.

    - In **Mode**, select the format for the data:

      - **Series as rows** formats the data in rows in the CSV file.

      - **Series as columns** formats the data as columns in the CSV file.

    - In **Date Time Format**, enter the values to specify the date format, for example:
      `YYYY-MM-DDTHH:mm:ssZ`

    - Determine whether to use **Excel CSV dialect** (enabled by default).

8.  Click **Export**.

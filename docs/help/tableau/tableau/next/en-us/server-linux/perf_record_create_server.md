---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 476bd5604bfd6a33a66e8e0329fb91d5603c6ca091edee337f9658a1fd6195fd
title: Create a Performance Recording
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/perf_record_create_server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/perf_record_create_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d936e80bdf0ac317dad8d2ac5e7e4b5749284de759166d2508420cb5a0915357
description: Enable and create a performance recording for a view on Tableau Server.
---
[Skip to main content](#main-content)

# Create a Performance Recording

The Performance Recording feature in Tableau records performance information about key events as you interact with a workbook. You can then view performance metrics in a workbook that Tableau creates to analyze and troubleshoot different events that are known to affect performance:

- Query execution
- Compiling query
- Geocoding
- Connections to data sources
- Layout computations
- Extract generation
- Blending data
- Server rendering (Tableau Server only)

Tableau support may ask that you create a performance workbook as they work with you to diagnose performance issues.

Looking for Tableau Server on Windows? See [Create a Performance Recording](https://help.tableau.com/current/server/en-us/perf_record_create_server.htm "Opens topic in a new browser tab").

## Enable Performance Recording for a Site

By default, performance recording is not enabled for a site. A server administrator can enable performance recording site by site.

1. Navigate to the site for which you want to enable performance recording.
2. Select Settings:
    
    ![Workbook performance metrics page.](/tableau/next/en-us/server-linux/en-us/Img/server-workbook-perf-metrics-settings.png)
3. Under Workbook Performance Metrics, select Record workbook performance metrics.
4. Select Save.

## Start a Performance Recording for a View

1. Open the view you want to record performance for.
    
    When you open a view, Tableau Server appends ":iid=<_n_\>" after the URL. This is a session ID. For example:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:iid=1
2. Type `:record_performance=yes&` at the end of the view URL, immediately before the session ID. For example:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:record\_performance=yes&:iid=1
3. Select the **Refresh** button in the toolbar.
4. Load the view.

## View a Performance Recording

While a performance recording is taking place, a new icon displays on the menu bar:

![](/tableau/next/en-us/server-linux/en-us/Img/server_perf_recording.png)

Use this to view a performance recording:

1. Click the See performance recording data icon to open a performance workbook. This is an up-to-the-minute snapshot of performance data. You can continue taking additional snapshots as you continue working with the view; the performance data is cumulative.
2. Move to a different page or remove `:record_performance=yes` from the URL to stop recording.

## Using a performance recording

For information about how to interpret a performance recording, see [Interpret a Performance Recording](https://help.tableau.com/v0.0/server-linux/en-us/perf_record_interpret_server.htm).
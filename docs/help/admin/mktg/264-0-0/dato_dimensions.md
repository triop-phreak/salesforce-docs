---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95c9dc5d5580f93d1cfee09e33cce062200eb8535ea038b74dbc219bdf91dcb8
title: Dimensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_dimensions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_dimensions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61575e272ae8075ca1f036518eb6a364b8fbf5df783c7b026e9d71617e23c451
description: In Marketing Cloud Intelligence, a dimension is a qualitative non-numerical attribute that provides information about your dataset, for example, campaign name and campaign ID. A dimension can’t be counted, even when it includes a number. For instance, a campaign ID consists of numbers but you can’t calculate them.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Dimensions

In Marketing Cloud Intelligence, a dimension is a qualitative non-numerical attribute that provides information about your dataset, for example, campaign name and campaign ID. A dimension can’t be counted, even when it includes a number. For instance, a campaign ID consists of numbers but you can’t calculate them.

The dimension list shows which dimensions the data model uses and are available in your workspace. The available dimension types are: Text, Date, Link, Image, Number, Video.

From the dimension list, you can:

- Export the dimension list.
- Edit dimension display names.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note If a calculated dimension is inherited from another workspace, you can edit it only in the original workspace.
- Replace a dimension across your workspace.
- View the data stream associated with the dimensions.
- View which dimensions are mapped and unmapped.

- **[Calculated Dimensions](https://help.salesforce.com/s/articleView?id=mktg.dato_dimensions_calculated.htm&release=264.0.0&type=5)**  
    A calculated dimension is a non-numerical field or dimension that you can create on top of your existing data. Calculated dimensions don’t exist physically in the database. Rather, each calculated dimension represents a query that can be referenced to from any report, pivot table, and widget in your dashboard pages.
- **[Calculated Dimension Functions](https://help.salesforce.com/s/articleView?id=mktg.dato_dimensions_functions.htm&release=264.0.0&type=5)**  
    Marketing Cloud Intelligence provides basic functions you can use to create dynamic calculated dimensions
- **[Applying Pacing Dimensions](https://help.salesforce.com/s/articleView?id=mktg.dato_pacing_dimensions.htm&release=264.0.0&type=5)**  
    When viewing periodic data at a daily level, the data appears as spikes of metrics on the first day of the week or month. To avoid data spikes, you can map one or more pacing dimensions to the data stream. Pacing equally divides periodic data into multiple chunks of rows and spreads the chunks over the selected time period. Because pacing creates multiple new rows across the time period, using a pacing dimension can increase your row count.
- **[Dimension Explorer in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_dimension_explorer.htm&release=264.0.0&type=5)**  
    The Dimension Explorer shows the values of all the dimensions in the platform and the origin of these values. Use the Dimension Explorer when you need to troubleshoot dimension issues so you can get to the root of the problem.
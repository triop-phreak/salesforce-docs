---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b30e57a53198db162429cef163a785e288f654fc2250a54c23ed87f72328dfc
title: Measurements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_measurements.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_measurements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abbefdb89989753009357c1d72f19540a3620616274b29495803d1e5ce8a5527
description: In Marketing Cloud Intelligence, measurements are quantitative numerical data that you can count, for example, number of clicks and emails opened. Measurements are used to set KPIs and analyze your data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Measurements

In Marketing Cloud Intelligence, measurements are quantitative numerical data that you can count, for example, number of clicks and emails opened. Measurements are used to set KPIs and analyze your data.

The Measurement list, found in the Connect & Mix tab under the measurement menu, shows which measurements the data model uses and the entities the measurements are associated with.

The available measurement types are: Currency, Number, Duration, and Percentage.

The available aggregation types are: AVG, COUNT, FIRST, LAST, LIFETIME, MAX, MIN, and SUM.

From the Measurement list, you can:

- Export the measurement list.
- Edit the measurement display names, type, and aggregation.
- Replace a measurement across your workspace.
- View which data streams the measurement is mapped to.
- View which measurements are mapped and unmapped.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note If a calculated measurement is inherited from another workspace, you can edit it only in the original workspace.

- **[Calculated Measurements](https://help.salesforce.com/s/articleView?id=mktg.dato_measure.htm&release=264.0.0&type=5)**  
    A calculated measurement is a numerical custom calculation that you can create on top of your existing data. The calculated measurement doesn’t physically exist in the database. Rather, it represents a query that you can reference from any report, pivot table, or widget in your dashboard pages.
- **[Filtered Measurements](https://help.salesforce.com/s/articleView?id=mktg.dato_measure_filtered.htm&release=264.0.0&type=5)**  
    A filtered measurement is used to customize an existing measurement to include information relating to a specific dimension attribute.
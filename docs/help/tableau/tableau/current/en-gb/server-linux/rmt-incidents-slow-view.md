---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a267e58fe554bf3a0cdf4d0854aae91ba8b513cd64d45878613f953f492df00
title: Slow View
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/rmt-incidents-slow-view.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/rmt-incidents-slow-view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ffeb9c16dc47062d0bbeac0701126887eedbad2ca871e4cebad0491f8704fa1
description: Understand and configure slow view incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Slow Views Incidents

_Slow View_ incidents are triggered when any view request takes too long to load.

By default, a slow view incident will trigger a warning if any view request takes at least 1 minute to load.

## Configure Slow View Incident Thresholds

To set the thresholds for slow view incidents, under the **Admin** menu, select **Configuration**, and go the **Incidents** tab.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Key</th><th>Required?</th><th>Description</th></tr></thead><tbody><tr><td><b>Severity</b></td><td>Required</td><td><p>See <a href="https://help.tableau.com/current/server-linux/en-gb/rmt-incidents-index-incidents.htm#incident-severity-levels">Incident Severity Level</a>.</p></td></tr><tr><td><b>Duration</b></td><td>Required</td><td>The minimum duration for a query to be considered slow. Values are in seconds.</td></tr><tr><td><b>Tableau Users</b></td><td>Required</td><td><p>This threshold is can be either applied to specific users when they make view requests or for all users. Default is <b>All Users</b>.</p></td></tr><tr><td><b>Content</b></td><td>Required</td><td><p>Content includes workbooks and views. This threshold can be applied to a single view or all views. If a workbook is specified, the threshold would be applied to all the views in that workbook. To specify a view, use the share URL. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-gb/embed_structure.htm">How View URLs are structured</a>.<br>You can also exclude certain views or workbooks by specifying exceptions.</p><p>Default is <b>All Views╡</b></p></td></tr></tbody></table>

Only one incident is created per view request. The Resource Monitoring Tool evaluates all the incident triggers, and if multiple triggers match a specific view request, then the triggers are ranked in order of priority and specificity. The highest ranking trigger is used to create the incident.

For example, a trigger with a severity of critical is ranked higher than a severity of warning.
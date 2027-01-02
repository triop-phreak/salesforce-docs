---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3709411bff2221f2aa68bb80a9d859b10c7a1b56f8d7a2fa85194758cc7d28aa
title: Optimize Bridge Refresh Performance
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_bridge_eds_performance.md
canonical_url: https://help.tableau.com/current/online/en-us/to_bridge_eds_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 245d525bed321a6bd372a390d9836680c05e440ada290022ef3898edc1d131bd
description: Optimize Tableau Bridge refresh performance for embedded data sources.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Optimize Bridge Refresh Performance

Tableau Bridge supports extract refreshes of published data sources and embedded data sources. Publish data sources allow you to widen the audience for your data analysis within your organization. Embedded data sources are saved to a workbook and can be shared easily without having to separately share the data source.

Both published data sources and embedded data sources have advantages. In general, a published data source refresh through bridge is best for long-running refresh tasks. An embedded data source refresh through bridge is best for short running refresh tasks and for integrated data sources.

The table below shows a few recommendations for choosing between published data sources and embedded data sources based on performance when using Bridge.

**Note**: Performance can vary depending on the hardware and infrastructure you’re running on.

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 280px;">
                    <col style="width: 300px;">
                    </colgroup><tbody>
                        <tr>
                            <td><b>Use a published data source </b>
                            </td>
                            <td><b>Use an embedded data source</b>
                            </td>
                        </tr>
                        <tr>
                            <td>Publishing data sources is a step toward centralizing data management. You can share the data source with multiple workbooks and create policies geared toward minimizing data source proliferation and helping people find the right data for the work they do.
For more information about published data sources, see <a href="https://help.tableau.com/current/pro/desktop/en-us/publish_datasources_about.htm">Best Practices for Published Data Sources</a>.</td>
                            <td>You don’t want to share the data sources. Data is available only inside the workbook; it isn’t available for other users to connect to.</td>
                        </tr>
                        <tr>
                            <td>When connecting to an integrated data source that includes only private network connections or where there are only lightweight public connections along with private network connections.</td>
                            <td>The embedded data source includes large data sets from a public network data source and short-running tasks from private network connections.</td>
                        </tr>
                        <tr>
                            <td>For long-running refresh tasks, and depending on your Bridge deployment, a published data source can deliver better performance.</td>
                            <td>
                                <p>For short running refresh tasks. Using embedded data sources may not provide optimal performance if the refresh time for your data source is expected to be more than 10 minutes on an existing published data source or workbook with direct connections to data.

</p>
                                <p> To ensure that long-running refresh tasks don't take up all system resources and don't prevent refreshes of other extracts on your site, Tableau Cloud enforces a timeout limit of 120 minutes for refresh tasks. See <a href="https://help.tableau.com/current/online/en-gb/schedule_add.htm">Time limit for extract refreshes</a>.
                        </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Troubleshooting an embedded data source extract refresh

If a refresh task reaches the timeout limit, you can try to resolve the issue using the following options.

- Reduce the size of extracts. For more information, see [Optimize for Extracts.](https://help.tableau.com/current/server/en-us/perf_optimize_extracts.htm)
- If you’re using a full refresh, using an incremental refresh may help in some instances. For more information, see [Staying within the timeout limit](https://help.tableau.com/current/online/en-us/schedule_add.htm).
- Convert the embedded data source to a published data source.
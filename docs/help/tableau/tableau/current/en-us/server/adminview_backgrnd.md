---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 988252ab788b4f582313b5ed38fdf2af938d9577bc3779cf4130b959c5cf3481
title: Background Tasks for Extracts
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/server/en-us/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 025e9575d8c9a80a1ec8836cf32dbeb59202e9d7f5b7a9c32a1e32e4a43f1dd0
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Skip to main content](#main-content)

# Background Tasks for Extracts

The Background Tasks for Extracts view displays extract-specific tasks that run on the server.

![The time-series graph displays the number of extracts run on the server over the past seven days, while the bar chart illustrates the daily count of successful and failed extracts.](/tableau/current/en-us/server/en-us/Img/adminview_extract.png)

## Understand this view

To better understand this pre-built admininstrative view, make note of the following:

- The table, "What Extracts Ran on this Server," lists the extracts that ran in the time period specified in Timeline.
- You can click Success or Error to filter the table based on status.
- You can also click a specific task to update the "How Much Time did Extracts Take" graph for the selected task.
- The table, "How Many Extracts Succeeded or Failed," updates for the status (success or failure) of the task, but the count of extracts that succeeded or failed does not change.

### Status

Tasks can have a status of success or error.

<table class="table--plain">
                    <thead>
                        <tr class="Head-Header1">
                            <th>Icon</th>
                            <th>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="Body-Body1">
                            <td>
                                <img src="https://help.tableau.com/current/server/en-us/Img/icon_adminview_error.png" alt="Admin view error icon.">
                            </td>
                            <td><b>Error</b>—Server was unable to complete
the task. </td>
                        </tr>
                        <tr class="Body-Body1">
                            <td>
                                <img src="https://help.tableau.com/current/server/en-us/Img/icon_adminview_success.png" alt="Admin view success icon.">
                            </td>
                            <td><b>Success</b>—Server completed the task. </td>
                        </tr>
                    </tbody>
                </table>

### See details about a task

For details on about the task, use your mouse to hover over the success or error icon.

![Information on the data extract status.](/tableau/current/en-us/server/en-us/Img/adminview_extract_details.png)
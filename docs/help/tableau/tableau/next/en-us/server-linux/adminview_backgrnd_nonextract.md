---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2047bfed54f29edd8249d6780a66a15ed6bf086a204572d8a8ee4c30cc619eb
title: Background Tasks for Non Extracts
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0aa62fba8f950c7496008beccb6858bf9098fb0c85375c067fa402909817021f
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Skip to main content](#main-content)

# Background Tasks for Non Extracts

The Background Tasks for Non Extracts view displays tasks that the server runs that are not related to extract refreshes. For example, edited OAuth connections, subscription notifications, and so on.

![A time-series chart displays the tally of accomplished and aborted background tasks within the past 24 hours, while a comprehensive table itemizes each task and its frequency of execution.](/tableau/next/en-us/server-linux/en-us/Img/adminview_nonextract.png)

A table lists the tasks that ran in the time range specified. Click Success or Error to filter the table based on status. Select a specific task in the How Many Tasks Succeeded or Failed on this Site table to update the What Background Tasks Ran on this Site graph for the selected task.

Tasks can have a status of success or error. For details about the task, use your mouse to hover over the success or error icon.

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
                                <img src="https://help.tableau.com/v0.0/server-linux/en-us/Img/icon_adminview_error.png" alt="Admin view error icon.">
                            </td>
                            <td><b>Error</b>—Server was unable to complete
the task. </td>
                        </tr>
                        <tr class="Body-Body1">
                            <td>
                                <img src="https://help.tableau.com/v0.0/server-linux/en-us/Img/icon_adminview_success.png" alt="Admin view success icon.">
                            </td>
                            <td><b>Success</b>—Server completed the task. </td>
                        </tr>
                    </tbody>
                </table>

Details that you can see about the task are its ID, status, priority, when it was created, started and completed. You can also see its runtime: the total run time of the background job, which includes the run time of the job plus background job overhead such as initialization and cleanup. You can also see which backgrounder the job is running on.

## Other articles in this section
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8abb72d5497604b9f60321216fd39b6b9078318322fd72a05456ab92f77863c4
title: Background Tasks for Non Extracts
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/server/en-us/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d8b68e3a8e5cb91bf90befbf4c2f0fdf8d51c5b489a7a04e67b545ceb07ceb03
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Skip to main content](#main-content)

# Background Tasks for Non Extracts

The Background Tasks for Non Extracts view displays tasks that the server runs that are not related to extract refreshes. For example, edited OAuth connections, subscription notifications, and so on.

![A time-series chart displays the tally of accomplished and aborted background tasks within the past 24 hours, while a comprehensive table itemizes each task and its frequency of execution.](/tableau/current/en-us/server/en-us/Img/adminview_nonextract.png)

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

Details that you can see about the task are its ID, status, priority, when it was created, started and completed. You can also see its runtime: the total run time of the background job, which includes the run time of the job plus background job overhead such as initialization and cleanup. You can also see which backgrounder the job is running on.

## Other articles in this section
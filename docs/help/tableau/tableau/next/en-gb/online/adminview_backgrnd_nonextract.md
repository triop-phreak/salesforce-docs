---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d151419e9c9f348abdacff9ac688e41430af51e3fa7c5bf6ee40001e905a4ab
title: Background Tasks for Non Extracts
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f15314f5b203badfe8d00c5a72440604f634aa341d7294b9378ef4302aa78dc
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Skip to main content](#main-content)

# Background Tasks for Non Extracts

The Background Tasks for Non Extracts view displays tasks that the server runs that are not related to standard Online extract refreshes. For example, Bridge Refresh jobs, edited OAuth connections, subscription notifications, and so on. This view gives you a snapshot of Tableau Cloud activity over the past 30 days.

A table lists the tasks that ran in the time range specified. Click Success or Error to filter the table based on status. Select a specific task in the How Many Tasks Succeeded or Failed on this Site table to update the What Background Tasks Ran on this Site graph for the selected task.

Tasks can have a status of success or error. For details about the task, use your mouse to hover over the success or error icon.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icon</th><th>Description</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/online/en-gb/Img/icon_adminview_error.png" alt="Admin view error icon."></td><td><b>Error</b> – Server was unable to complete the task.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/online/en-gb/Img/icon_adminview_success.png" alt="Admin view success icon."></td><td><b>Success</b> – Server completed the task.</td></tr></tbody></table>

Details that you can see about the task are its ID, status and priority and when it was created, started and completed. You can also see its runtime: the total runtime of the background job, which includes the runtime of the job plus background job overhead such as initialisation and cleanup. You can also see which backgrounder the job is running on.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7566b0b0b51f25b9c41d4042eb3aaaa7b67d88383ab1d01892ec9b1b8987afaf
title: Background Tasks for Non Extracts
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/online/en-gb/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d10b456e2f240dde59844fc18cfadb5caa9216fc367d6b9e84054f251cf4795
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Skip to main content](#main-content)

# Background Tasks for Non Extracts

The Background Tasks for Non Extracts view displays tasks that the server runs that are not related to standard Online extract refreshes. For example, Bridge Refresh jobs, edited OAuth connections, subscription notifications, and so on. This view gives you a snapshot of Tableau Cloud activity over the past 30 days.

A table lists the tasks that ran in the time range specified. Click Success or Error to filter the table based on status. Select a specific task in the How Many Tasks Succeeded or Failed on this Site table to update the What Background Tasks Ran on this Site graph for the selected task.

Tasks can have a status of success or error. For details about the task, use your mouse to hover over the success or error icon.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icon</th><th>Description</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/en-gb/Img/icon_adminview_error.png" alt="Admin view error icon."></td><td><b>Error</b> – Server was unable to complete the task.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/en-gb/Img/icon_adminview_success.png" alt="Admin view success icon."></td><td><b>Success</b> – Server completed the task.</td></tr></tbody></table>

Details that you can see about the task are its ID, status and priority and when it was created, started and completed. You can also see its runtime: the total runtime of the background job, which includes the runtime of the job plus background job overhead such as initialisation and cleanup. You can also see which backgrounder the job is running on.
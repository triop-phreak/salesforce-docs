---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 660df4915c54d06ee6dafc26cd6a4366deda929662be2d97365219ec46014643
title: Viewing Test History
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-functional-monitoring/afm-view-test-history.md
canonical_url: https://docs.mulesoft.com/api-functional-monitoring/afm-view-test-history
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3e22c809be0cd0969195f3f36d9a4ec4cdbef3b1b8e6b326f739fc20f8fc314b
description: MuleSoft Documentation Site
products:
  - API Functional Monitoring
latest: true
---
---
product: API Functional Monitoring
---

# Viewing Test History

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can review the details of past test runs.

## View Test History

1.  Select the monitor for which you want to view test results.

2.  Click **View Monitor History** (![afm ui history button](/mulesoft/current/en-us/api-functional-monitoring/_images/afm-ui-history-button.png)) to
    view a list of recent test runs.

    The **History** page is opened for the test. The page displays the status of each execution as
    well as the following associated statistics:

    - The number of endpoints passed from the total number of endpoints tested

    - How long the execution lasted

    - The configuration associated with the execution

    - When the test was last executed

    - The location from which the test was run

3.  Click an execution to see extra information for each tested endpoint:

    - The status of the test

    - The amount of time since the test was executed

    - The type of request

    - The headers in the request

    - The headers in the response

    - The results of the test assertions

## Download Test History

You can download the `result.json` file that contains the full execution information.

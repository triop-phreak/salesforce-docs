---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d30f5493768c5f44d36e3b69d4c35a05abf01ed70fddd61f212f47ffdf47b293
title: Downloading Monitors
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-functional-monitoring/afm-download-test.md
canonical_url: https://docs.mulesoft.com/api-functional-monitoring/afm-download-test
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c8b8623eb5e36a88f1da01941c5bde5035407a8ecd75d0b26a0808ef04164314
description: MuleSoft Documentation Site
products:
  - API Functional Monitoring
latest: true
---
---
product: API Functional Monitoring
---

# Downloading Monitors

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can download a monitor and modify it on your computer. Then, you can either run the monitor by
using the BAT CLI or upload the monitor into the online interface for API Functional Monitoring.

If you are new to writing monitors manually, you can download monitors, see how they are structured,
and view the content of the files. The knowledge you gain can help you write your own monitors.

## Download a Monitor

1.  Select the monitor to download.

2.  Click the monitor to enter the monitor detail page.

3.  Click **More** (![afm ui more button](/mulesoft/current/en-us/api-functional-monitoring/_images/afm-ui-more-button.png)) > **Download Monitor** to
    download a monitor as BAT source.

    The ZIP file is downloaded with the following naming convention:

    `<your Anypoint Platform group ID>_<the name of the monitor>_<the test version>.zip`

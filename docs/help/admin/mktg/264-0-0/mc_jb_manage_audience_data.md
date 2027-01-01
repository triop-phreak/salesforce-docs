---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b16ce3679287a682dcc982b87abf125d3c381ec025ac582ccbda1de6cd5a2e2
title: Choose How to Process Entry Source Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_manage_audience_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_manage_audience_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b12ceef3482d71d288acc9ecac313ba3e0afc2b8621060343a0be53045ee0c29
description: Configure your Journey Builder entry source so that it promotes efficient processing. When an entry source includes a repeating schedule, choosing a processing option is necessary. Processing options tell Journey Builder how to evaluate contacts in a data extension or list.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Choose How to Process Entry Source Data

Configure your Journey Builder entry source so that it promotes efficient processing. When an entry source includes a repeating schedule, choosing a processing option is necessary. Processing options tell Journey Builder how to evaluate contacts in a data extension or list.

Choosing how Journey Builder evaluates an entry source to determine which contacts enter the journey also ensures that records are processed efficiently. You can set up the entry of contacts into a journey in two ways.

- Enter the journey one time when it’s activated.
- If the entry source data is continually updated, set a schedule to occur one time or continually.

When you set a schedule that repeats, you select a processing option.

- To evaluate only new contacts added since the previous run for journey entry, select **Evaluate new records only**. For the journey's first scheduled run, choose whether to evaluate all data extension records on only the first run or records added after activation. This evaluation option is typically used when a process exists to add new rows to the source data extension without deleting or overwriting existing rows. For example, the automation with an import activity appends records to a data extension. Using this option typically results in faster, more efficient processing.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note When you refresh a filtered data extension, all records are overwritten. We don't recommend using a filtered data extension with **Evaluate new records only** option.
- To evaluate all records in a data extension each time according to the entry source's schedule, select **Evaluate all records**. Use this option only when records in the data extension are continually updated. Using this option typically results in slower processing.

To improve performance and ensure that all eligible contacts in the entry source enter the journey without slowing the admission process, select the applicable processing option.
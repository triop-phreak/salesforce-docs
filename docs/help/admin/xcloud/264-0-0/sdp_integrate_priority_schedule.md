---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8e905e62be714e473ea6d9132e5f6b11f08c4d30d9028b9e58525afbd2b3646
title: Schedule Smarter with Priority Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_priority_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_priority_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5de8be6c385443a2ef0e5305dc9395d47703aee8c1d022ad78e1b9d5d604fdec
description: Priority scheduling for Salesforce Data Pipelines recipes automatically manages your run queue. It prioritizes smaller and faster runs while ensuring that larger and longer runs are completed on time. Priority is automatically calculated based on factors such as historic runtime, dataset input size, and CSV file size. Priority scheduling is most helpful to smooth out occasional queue-time spikes. If you never or frequently see long queue times, then priority scheduling isn’t as helpful. Activate the feature in advance to manage your queue, not during a problem when your queue is already overloaded. This feature doesn’t increase your maximum number of concurrent runs.
products:
  - Cross Cloud
release: "264"
---
# Schedule Smarter with Priority Scheduling

Priority scheduling for Salesforce Data Pipelines recipes automatically manages your run queue. It prioritizes smaller and faster runs while ensuring that larger and longer runs are completed on time. Priority is automatically calculated based on factors such as historic runtime, dataset input size, and CSV file size. Priority scheduling is most helpful to smooth out occasional queue-time spikes. If you never or frequently see long queue times, then priority scheduling isn’t as helpful. Activate the feature in advance to manage your queue, not during a problem when your queue is already overloaded. This feature doesn’t increase your maximum number of concurrent runs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

For example, you schedule three recipes to run at the same time. One is larger with more rows and runs for 30 minutes. The other two are smaller with fewer rows and run for three minutes. The larger recipe’s run request arrives a millisecond before the shorter requests. Without priority scheduling, requested runs are queued first in, first out, so the smaller runs wait 30 minutes until the larger run finishes. With priority scheduling, the smaller recipes execute first because of their shorter run time, followed by the larger run. If higher-priority runs continue to queue in front of the longer run, the queue temporarily switches to first in, first out an hour after the scheduled request.

1. From Setup, enter Analytics in the Quick Find box, then select **Settings**.
2. Select **Use priority scheduling for recipe and dataflow requests**.
3. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)
    
    Note You can disable priority scheduling at any time to return to a first in, first out queue.
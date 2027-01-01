---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 919b62a874e93213e72efb6ef35e4707ec67740e96dddde006290f15a2dd95d7
title: Trial Runs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/scale_test_trial_runs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.scale_test_trial_runs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 051b260febf0e212e1b681a381312e6e1e290c5fd9859ae4177f6f38c61689a9
description: Run small baseline tests to validate your JMeter or Playwright scripts and calculate target RPS before booking a full-scale load test.
products:
  - Cross Cloud
release: "264"
---
# Trial Runs

Run small baseline tests to validate your JMeter or Playwright scripts and calculate target RPS before booking a full-scale load test.

Trial runs execute a small traffic simulation against your org to confirm that your scripts faithfully replicate production behavior and to size the actual test. A trial run with **Available** status within the last 15 days is required before you can book a scale test.

1. In Scale Test, go to **Test Environment Setup** and select **Manage Workloads**. Enter your GitHub repository URL and personal access token, then click **Fetch Workloads**. Confirm imported workloads show **Valid** status.
2. Select **Trial Runs**. Enter a trial name of your choice. Your org ID is auto-fetched from your logged-in org. No scripts are required. Click **Submit**.
3. After the trial run completes, review accuracy rates across UI, DB Read, DB Write, and Error Logs. Rates of 90% or higher indicate a reliable production proxy. Trial runs show accuracy percentages only. Results files are generated for full scale tests only.
4. Calculate your target RPS.
    
    - **Production baseline available**: Scale Test uses your trial run results to calculate accuracy and size the full test.
    - **No production baseline** (for example, a new feature): Select a trial run date and time, then enter a scaling factor. Target RPS = base RPS × scaling factor ÷ 100%. To simulate 2x your current load, enter a scaling factor of 200%.

**Best practices:**

- Run it early. Don't wait until the week of your booked slot.
- Use production-representative data and the real persona profiles, permission sets, and licenses.
- If a production baseline is available and accuracy is below 90%, iterate on your workload scripts and data before retrying rather than rebooking. Trial runs for new features without a production baseline don't generate an accuracy metric.
- Confirm that the target RPS from your trial run matches the load you expect to achieve during your scale test.
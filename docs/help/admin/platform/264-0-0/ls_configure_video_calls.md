---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a38869d2eb9be65381d87cf1180e487c387532f7ffee05d17bbac836a3f209a5
title: Configure Video Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_configure_video_calls.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_configure_video_calls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58b25751c9f1fa45f0782e8d8121fb9946b682c7ad8c61c3c81cd7a2dae0e6cc
description: After you set up your AWS account and your connection to Salesforce, configure video appointments.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Configure Video Calls

After you set up your AWS account and your connection to Salesforce, configure video appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Video Call, and then select **Video Call Configuration**.
2. Click **New Video Call Configuration**.
3. Enter a label and an API name.
4. For usage type, select **Chime**.
5. Enter the named credential related to your AWS Chime connection.
6. Select the visit region that your AWS admin used when setting up your AWS Chime connection.
7. Enter the AWS IAM Chime Role as the external role identifier.
    
    If you don’t have the role, contact your AWS admin. The format of the value is `arn:aws:iam:00000000000:role/SampleChimeRole`.
8. If you don’t use engagement channels, specify appointment types for video appointments.
    
    You can specify multiple appointment types separated by semicolons.
9. In the Video Control Region and Messaging Region fields, select the region that you chose when creating named credentials.
10. Save your changes.
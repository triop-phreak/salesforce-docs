---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0c616093a235f3dcc73b8517a2d0f4418a8626e15bd2ccdf54e900696adff51
title: Purge Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_purge_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_purge_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9023c5b8b9ccf38b6c15b59c19afcb7abf79ddc0d0bb52519e06accaf4b5798
description: Meet data removal rules by setting purge policies in the Archive managed package that go over the original data expiration set when archiving. These policies permanently delete data.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Purge Policies

Meet data removal rules by setting purge policies in the Archive managed package that go over the original data expiration set when archiving. These policies permanently delete data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

For more information, see [Retention versus Purge Policy in Archive](https://help.salesforce.com/s/articleView?id=platform.archive_o_retention_vs_purge_policy_in_archive.htm&release=264.0.0&type=5 "Retention sets how long Archive keeps records. A purge policy deletes records before that period ends, such as for Right to Be Forgotten requests.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Archive Purge Policy Permission set is required to manage Purge Policies.

A purge policy runs once a day. You can also run it manually when the purge policy isn't running. On the Activities tab, review purge policy activity and download a CSV file that lists the purged records.

Each purge policy run deletes up to 1,000,000 records. For details about the run limit, legal hold, and Archived Data Protected from Purge, see [How Purge Policies Work](https://help.salesforce.com/s/articleView?id=platform.archive_o_how_purge_policies_work.htm&release=264.0.0&type=5 "A purge policy permanently deletes archived records that match your query conditions, up to 1,000,000 records in each run. It doesn't delete records under legal hold or records protected by Archived Data Protected from Purge.").

To configure permissions for purge policies:

1. Click the Setup gear icon to open the dropdown menu.
2. Select **Setup**.
3. In the Quick Find box, type "Permission Sets" and select **Permission Sets** from the results.
    
    Alternatively, click the arrow icon next to Users and select **Permission Sets**.
4. Assign the Archive Purge Policy Permission.
5. Click **Save**.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)

Warning Exercise caution when granting Purge Policy permissions, as purging records is permanent, and purged data can't be retrieved.

## Create a Purge Policy

Create a purge policy that deletes archived records.

1. Go to the Policies tab and click **Select +New Policy**.
2. In the policy creation window, choose **Purge Policy**.
    
    The new purge policy window opens.

## Add Your Policy Details

In the purge policy form, provide this information.

- Description: Add a description to explain the purpose of the policy.
- Policy Name: Enter a recognizable name for the policy. For example, "Inactive Cases Opened 2 Years Ago."
- **Enabled**: Select this checkbox to turn on the Purge Policy.
    - View the last modified date as per the user's browser.
    - View the Modified by Identity.

To configure query details:

1. From the Archive Root Object dropdown menu, select the relevant object for the purge operation.
2. From the Field dropdown menu, select the relevant option.
    
    Newly added fields can take up to 24 hours to appear in this list.
3. Choose an operator, such as equals, less than, greater than, and so on, that defines the condition.
    
    Archive treats number fields as text. For number fields, select equals.
4. Optionally, add a Date Category to refine your query further.
5. Enter or Select a Value: The available values depend on your selected operator.
    
    Additional Query Options
    
    - +Add Condition: To add another condition, click **+Add Condition** and repeat the steps above.
    - Reset: Click the **Reset** button to clear all conditions and start over.
    - Delete Condition: Click the **Delete** icon to remove any condition.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)
    
    Warning
    
    Set at least one condition. A purge policy without a condition deletes all archived records of the root object when it runs.
    
    Records removed via the purge policy can't be recovered. Exercise caution regarding access.
6. Click **Save**.

## Estimate and Run a Purge Policy

The Estimate feature provides insight into the records scheduled for purging according to the policy for the next execution.

1. Click the **Policies** tab.
2. Select a Purge Policy.
3. Click **Estimate**.
    
    The estimate process begins, and you're redirected to the Policies table.
4. After the estimate process completes, go to the Activities tab.
5. Locate the Execution Details column and click **Download File**.
6. To review all records to be purged with this policy, open the downloaded file.

## Run a Purge Policy

Run a purge policy manually, without waiting for the scheduled run.

1. Select the Purge Policy you wish to execute.
2. Click **Run Now**.
    
    A warning appears. You can't start a run while the purge policy is still running.
3. Click **Confirm** to initiate the purge process.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)
    
    Warning Archive purges up to 1,000,000 records that match this purge policy in the background. You can't recover them. To follow progress, go to the Activities tab.
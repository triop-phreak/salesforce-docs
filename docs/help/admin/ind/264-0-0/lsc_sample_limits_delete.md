---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e16573fcd1bdbc045d7c0b334133a343c102030b1966aac9423f0ad829856e7
title: Delete All Sample Limits for an Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limits_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf3793f225a4f50c0ec28d5191fdb90abe0c239ed27d4d4fc3f498240e038dea
description: To remove outdated restrictions on sample distribution across all accounts, delete sample limits for a specific template. Then, you can apply new templates for those accounts.
products:
  - Life Sciences
release: "264"
---
# Delete All Sample Limits for an Account

To remove outdated restrictions on sample distribution across all accounts, delete sample limits for a specific template. Then, you can apply new templates for those accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103661e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103661e66 ">To run sample limit jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103661e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Running this job doesn’t delete provider sample limit records that are in use for sample limit transactions. To replace the template that’s in use, assign and initialize a new template for that account or segment. Then, run this job to delete the sample limits associated with the old template.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Sample Limits**, and then select **Sample Limit Jobs**.
3. Under Delete Sample Limits, click **Run Now**.
4. Select the template that you want to delete sample limits for.
5. To determine how many sample limits to delete in this job, adjust the batch size.
6. Run the job.
    
    The job runs asynchronously. To see the job’s status, monitor the list on the Sample Limit Jobs page.

To verify that sample limits are deleted after the job runs, go to the App Launcher, and then find and select Provider Sample Limits. All sample limits created from the template are deleted and no longer appear in the list view.
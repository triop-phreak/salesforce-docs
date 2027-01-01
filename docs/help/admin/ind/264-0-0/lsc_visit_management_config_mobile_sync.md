---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cba671c55a28483c1ea97067d3d9b1e86123fe86aa33ce2fcbed09e12101ca5e
title: Configure Mobile Sync Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_mobile_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_mobile_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00e39779bd0d50c11e39b15b8524d92dd855ec7be76f77100f7cb275b9aff485
description: Improve mobile app performance and reduce data usage with a more efficient synchronization model. Turn on periodic background synchronization during idle times so that field reps have the most current data is always available to field reps.
products:
  - Life Sciences
release: "264"
---
# Configure Mobile Sync Settings

Improve mobile app performance and reduce data usage with a more efficient synchronization model. Turn on periodic background synchronization during idle times so that field reps have the most current data is always available to field reps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d135519e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135519e68 ">To manage visit settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135519e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Mobile sync between the Life Sciences Cloud mobile app and your Salesforce org using Connect APIs or REST APIs counts against your org's daily API request limit in both directions.

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select **Synchronization** | **Mobile Sync Settings**.
3. Check the options to configure how mobile sync works for your org.
    
    - **Related Record Retrieve** fetches records that are related to the ones being synced.
4. Save your changes.
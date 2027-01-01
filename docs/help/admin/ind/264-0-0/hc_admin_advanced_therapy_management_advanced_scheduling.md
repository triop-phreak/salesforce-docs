---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccdb85f58a3c575d81e5126117629ba4b89777eb77252d60006d1a8e0fdb1f7b
title: Enable Advanced Scheduling Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_advanced_therapy_management_advanced_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_advanced_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0e7a7219667393d67789a5cffab26e402fd19f233ade54d08a6e8647fd21d61
description: To set up location-based prioritization rules and overrule the default lead time of therapy processes, activate advanced scheduling for therapies.
products:
  - Life Sciences
release: "264"
---
# Enable Advanced Scheduling Settings

To set up location-based prioritization rules and overrule the default lead time of therapy processes, activate advanced scheduling for therapies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d234862e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234862e66 ">To access the Advanced Therapy Management app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234862e66 ">Health Cloud Advanced Therapy Orchestration permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note After you activate Advanced Scheduling settings, you can’t disable it. After you activate Advanced Scheduling settings, you can't disable it. When Advanced Scheduling is enabled, lead time is determined only from work type steps, overriding any lead time defined in work procedure steps.

1. From Setup, in the Quick Find box, enter Advanced Therapy Management Settings, and then select **Advanced Therapy Management Settings**.
2. Click **Activate Advanced Scheduling**, and then click **Enable**.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63bdb9cc229f79432b3185c3b94006e204dc5780ed7feda28d1aae965d57ac4a
title: Cancel a Data Processing Engine Definition Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_cancel_definition_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_cancel_definition_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be7c5145e8671fff0444c47a3a20f495f5c0e2ab0c6d8ba15ce3106b2edb1773
description: You can cancel Data Processing Engine definition runs that are in progress before they start writing back results to the target objects. Cancel runs that have been running for a long time or runs started by mistake.
products:
  - Cross Cloud
release: "264"
---
# Cancel a Data Processing Engine Definition Run

You can cancel Data Processing Engine definition runs that are in progress before they start writing back results to the target objects. Cancel runs that have been running for a long time or runs started by mistake.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17404e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17404e63 ">To cancel a definition run:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17404e63 "><span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm&amp;release=264.0.0&amp;type=5" title="Assign users system permissions, object access, and permission sets that they require to manage, run, and monitor Data Processing Engine (DPE) definitions. User permissions for Data Processing Engine vary based on the runtime platform your company uses to run definitions.">View permissions information.</a>
              </span></td>

          </tr>
        </tbody>
      </table>

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/data_processing_engine/images/setup_icon.png), and select **Setup**.
2. In the Quick Find box, search for and select **Monitor Workflow Services**.
3. Open the run that you want to cancel.
    
    Ensure that you open a run that’s of the type Calc.
4. Click **Cancel Run**.
5. On the confirmation window, click **Cancel Run**.

#### See Also

- [_Industries Common Resources Developer Guide_: Batch Job Cancel](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_batch_job_cancel.htm)
- [_Bulk API 2.0 and Bulk API Developer Guide_: Upload Complete](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/close_job.htm)
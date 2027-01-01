---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 406276a6e85d9a7a5b6cc1d407fcdd04101d1561b415a495894ad62bf23fb516
title: Execute a Right to Be Forgotten Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/submit_rtbf_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.submit_rtbf_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 047f02ec1da100183ce2d658f37404bfe53c8b61954f37950dcaa8030fffdbee
description: Apply a Right to Be Forgotten policy to a customer record to delete the data from Salesforce.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Execute a Right to Be Forgotten Request

Apply a Right to Be Forgotten policy to a customer record to delete the data from Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22132e27">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22132e27 ">To create and use Right to Be Forgotten policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22132e27 ">ModifyAllData and PrivacyCenter</td>
          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

When you submit a Right to Be Forgotten request, the policy you selected is added to a queue that runs every 24 hours. You have the option to delete or immediately execute the request. After 24 hours, or after you immediately run the request, the entire customer record is deleted with no option to undo the action or restore the record.

To execute a Right to Be Forgotten request:

1. From the Privacy Center dashboard, under Right to Be Forgotten Policies, click **View All**.
2. Under Right to Be Forgotten (RTBF) Requests, enter the Record ID. For more information on how to find a Record ID, see [Find the ID of a record type](https://help.salesforce.com/articleView?id=000321696&type=1&mode=1&language=en_US).
3. Select the policy you want to apply to the request.
4. To add your execution request to a queue that runs every 24 hours, click **Submit**.
    
    ![RTBF requests modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/rtbf_execute_request.png)
5. Optionally, you can execute the request immediately or remove it from the queue. In the RTBF Requests tile, click the name of your request, and then click **Run Now**.

View the status and result of your request under RTBF Requests. You also see a history of all previous requests submitted.
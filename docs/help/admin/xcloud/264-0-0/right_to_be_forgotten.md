---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18fb045baea3178f09877850724efe47fa96d445f636b4bf86c739b428695991
title: Delete Data with Right to Be Forgotten Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/right_to_be_forgotten.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.right_to_be_forgotten.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c26c39376cbbb60a90240a78794da70d50464098ae2a40b3b5eb28e585530b00
description: For data subjects who want their data removed, create Right to Be Forgotten policies to run on individual customer records. Create policies that capture the objects you want to delete, then manually run the policy on a specific record at any time.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Delete Data with Right to Be Forgotten Policies

For data subjects who want their data removed, create Right to Be Forgotten policies to run on individual customer records. Create policies that capture the objects you want to delete, then manually run the policy on a specific record at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24594e36">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24594e36 ">To create and use Right to Be Forgotten policies:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24594e36 ">ModifyAllData and PrivacyCenter</td>

        </tr>
      </tbody>
    </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

From the RTBF tab in Privacy Center, you can create and edit as many policies as required. You can also execute a request and view the status and results of all executed requests.

- **[Create a Right to Be Forgotten Policy](https://help.salesforce.com/s/articleView?id=xcloud.rtbf_policies.htm&release=264.0.0&type=5)**  
    For data subjects who want their data to be erased, create Right to Be Forgotten policies to run on individual customer records. Create policies that capture the objects that you want to be deleted, then manually run the policy on a specific record at any time. Right to Be Forgotten policies are created at the object level to ensure all customer data is removed.
- **[Execute a Right to Be Forgotten Request](https://help.salesforce.com/s/articleView?id=xcloud.submit_rtbf_policy.htm&release=264.0.0&type=5)**  
    Apply a Right to Be Forgotten policy to a customer record to delete the data from Salesforce.
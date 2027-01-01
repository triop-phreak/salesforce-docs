---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6c9e16088f66055840814e47e3cfe60f357901dca7c36cb8e20095fca4f0196
title: Add Assessments to a Repossession
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_add_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c23a877171bad65250cdfbd1b14a7f8fd082e550b8f571ca103e5b1a4a6cdfe
description: Capture the legal, financial, and title checks a Repossession needs before manager approval, applied to the whole Repossession or to specific vehicles.
products:
  - Automotive
release: "264"
---
# Add Assessments to a Repossession

Capture the legal, financial, and title checks a Repossession needs before manager approval, applied to the whole Repossession or to specific vehicles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145932e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145932e63 ">To add assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145932e63 ">Industries Assessment</td>

          </tr>
        </tbody>
      </table>

1. On the Repossession record, click **Add Assessments**.
2. Optionally enter an assessment name.
3. Select a Type and Sub-Type.
4. Click **Search**.
5. In the results, select one or more templates, and click **Next**.
6. Choose what each assessment applies to. To assess the whole Repossession, select the Repossession checkbox. These are common assessments. To assess specific vehicles, select one or more repossession items.
7. Click **Submit**.

Salesforce creates an assessment for each template and target you selected, each with a status of In Progress. Complete the assessments, and then submit the Repossession for manager review. See [Review and Approve a Repossession Request](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_review_approve_request.htm&type=5&language=en_US).
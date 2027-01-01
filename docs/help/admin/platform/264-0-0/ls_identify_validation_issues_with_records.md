---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 876c513eb9e72c71b22f3182077aa05e6573ca71f6e1863742eb07b97c9df735
title: Identify Validation Issues with Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_identify_validation_issues_with_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_identify_validation_issues_with_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a75179b29c1e2d695833e583bd38780f2f00ceeaacbe74e86d5f73e2e7f8df5e
description: Check whether a record or record relationship has a validation issue. To validate a single record requires one object and a corresponding record. To validate a record relationship, you additionally provide a primary record ID and multiple related record IDs.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Identify Validation Issues with Records

Check whether a record or record relationship has a validation issue. To validate a single record requires one object and a corresponding record. To validate a record relationship, you additionally provide a primary record ID and multiple related record IDs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37318e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37318e66 ">To run Troubleshooter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37318e66 ">System Admin profile</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Troubleshooter, and then select **Troubleshooter** under Salesforce Scheduler.
2. Select the user profile.
    - To identify validation issues for an org setup, click **Admin**.
    - To identify validation issues for an Experience Cloud user, click **Experience Cloud User**, and then select the Experience Cloud user.
3. Click **Next**, and then click **Record Validation**.
4. To check a single record, select an object and a corresponding record, and click **Validate**.
5. To check a record relationship:
    1. Select an object, and then select a corresponding record.
    2. Select the related object name.
    3. Enter records for the related object.
    4. Click **Validate**.

- **[Record Validations](https://help.salesforce.com/s/articleView?id=platform.ls_troubleshooter_record_validations.htm&release=264.0.0&type=5)**  
    Salesforce Scheduler Troubleshooter can return these reasons when validating objects and related objects.
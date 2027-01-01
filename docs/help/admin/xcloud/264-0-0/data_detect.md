---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99fdbb0e71d1fba88003a986043faa28a2ca9fdf203911667731fd2afb07bf2a
title: Data Detect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdfcd947b9f835a56fbaccadbbdfaff73c1b9d64f3ce538521496f0750d68cfc
description: Data Detect helps you identify sensitive data within your org so you can take steps to protect it. It uses native platform-native technology so that you don’t rely on third-party services or port your data outside of Salesforce. Use Data Detect to expedite data categorization by aligning data sensitivity levels and categories to actual field data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Data Detect

Data Detect helps you identify sensitive data within your org so you can take steps to protect it. It uses native platform-native technology so that you don’t rely on third-party services or port your data outside of Salesforce. Use Data Detect to expedite data categorization by aligning data sensitivity levels and categories to actual field data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions.
            </p>
            <p style="margin-bottom:0;">Requires the Salesforce Shield add-on subscription or
              the Data Detect add-on license.</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Grant User Access to Data Detect](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_perm_setup.htm&release=264.0.0&type=5)**  
    Give users access to all policy actions, such as editing policies or viewing all records related to a Data Detect job session.
- **[Grant View Access to Any Sensitive Data in Data Detect Scan Results](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_view_encrypted.htm&release=264.0.0&type=5)**  
    Setting this specific extra permission allows a user to view or export sensitive data excerpts in Data Detect scan results.
- **[Data Detect Considerations](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_considerations.htm&release=264.0.0&type=5)**  
    Here are suggestions for improving your organization’s security posture around sensitive information handling.
- **[Use Data 360 with Data Detect](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_use_with_data360.htm&release=264.0.0&type=5)**  
    Use a Data Detect scan policy with Data 360 to scan and detect sensitive data in large batches and to ensure it's properly handled. Use of Data Detect consumes credits used for billing in Data 360 usage types.
- **[Create and Run a Scan](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_create_policies_run_scans.htm&release=264.0.0&type=5)**  
    Create a Data Detect scan policy to find sensitive data that users inadvertently enter into fields across your Salesforce Org. Run scans to detect instances of the custom patterns.
- **[See and Act on Scan Results](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_see_act_scan_results.htm&release=264.0.0&type=5)**  
    You can view your results for any sensitive data that was detected. After you've reviewed the Data Detect scan policy results, use them to bolster your data security and privacy strategy, especially with specific fields that have excessively sensitive data.
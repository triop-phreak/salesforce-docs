---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1bde0a8db377bfec72ac77129bbf292beda0b0c48cf15ea71d5d13d444bdc1b
title: Manufacturing Cloud Mappings for Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datastream_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datastream_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49e7a04b9d58e345d5d3c8fe9c52079961aa7bc270bedd02b3ebe44caf56969c
description: These data mappings are for the Case data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about issues that customers report, and to track customer satisfaction and issue resolution data. You can customize the mappings to meet your needs.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Mappings for Case

These data mappings are for the Case data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about issues that customers report, and to track customer satisfaction and issue resolution data. You can customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Here are the default mappings for the data stream.

  
| Data Model Object Field | Data Model Object Field Type | Corresponding Source Object Field |
| --- | --- | --- |
| Account | Text | Account ID |
| Account Contact | Text | Contact ID |
| Case Id | Text | Case ID |
| Case Number | Text | Case Number |
| Case Status | Text | Status |
| Case Type | Text | Case Type |
| Closed | Text | Closed |
| Created Date | DateTime | Created Date |
| Description | Text | Description |
| Escalated | Text | Escalated |
| External Record Id | Text | Asset ID |
| Last Modified Date | DateTime | Last Modified Date |
| Name | Text | Name |
| Origin | Text | Case Origin |
| Parent Case | Text | Parent Case ID |
| Product | Text | Product ID |
| Subject | Text | Subject |
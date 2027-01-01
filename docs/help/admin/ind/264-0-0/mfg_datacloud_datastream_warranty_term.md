---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16b1b177325c659b671bc974c82aaa10cf3aa1b3e36398b967d825de36d46802
title: Manufacturing Cloud Mappings for Warranty Term
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datastream_warranty_term.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datastream_warranty_term.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e3769df3197f72725b87eedbb5073ec93adfa0215cc699b57335273cc57184b
description: These data mappings are for the Warranty Term data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about warranty terms that define the labor, parts, and expenses covered, along with any exchange options that are provided to rectify issues with products. You can customize the mappings to meet your needs.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Mappings for Warranty Term

These data mappings are for the Warranty Term data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about warranty terms that define the labor, parts, and expenses covered, along with any exchange options that are provided to rectify issues with products. You can customize the mappings to meet your needs.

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
| Created Date | DateTime | Created Date |
| Description | Text | Description |
| Exchange Type | Text | Exchange Type |
| Exclusion Term | Text | Exclusions |
| Expenses Covered Duration | Number | Expenses Covered Duration |
| Expenses Covered DurationTime UOM | Text | Expenses Covered Unit of Time |
| Expenses Covered Percent | Percent | Expenses Covered |
| Labor Covered Duration | Number | Labor Covered Duration |
| Labor Covered Duration Time UOM | Text | Labor Covered Unit of Time |
| Labor Covered Percent | Percent | Labor Covered |
| Last Modified Date | DateTime | Last Modified Date |
| Name | Text | Warranty Term Name |
| Owner | Text | Owner ID |
| Parts Covered Duration | Number | Parts Covered Duration |
| Parts Covered Duration Time UOM | Text | Parts Covered Unit of Time |
| Parts Covered Percent | Percent | Parts Covered |
| System Modified Stamp | DateTime | System Modstamp |
| Usage Covered UOM | Number | Usage Covered |
| Warranty Duration Term | Number | Warranty Duration |
| Warranty Duration Time UOM | Text | Warranty Unit Of Time |
| Warranty Term Id | Text | Warranty Term ID |
| Warranty Type | Text | Warranty Type |
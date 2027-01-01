---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74146e45ddfd2938173d9f8de672a3317c0e4c25bd1851237fddce6a2d95d628
title: Import Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/discovery_framework_questions_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.discovery_framework_questions_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46c4dacccdde5f0850e04141585828b0a268514507fab52e2240fc26e7c7f7e5
description: Quickly create a high volume of questions by importing them into Salesforce.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Import Questions

Quickly create a high volume of questions by importing them into Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5599e64">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5599e64 ">To configure import or export settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5599e64 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

## Configure Import or Export Settings

Give users access to metadata APIs so that they can import and export assessment questions, assessment question sets, and assessment question versions.

To activate this feature in your org, contact Salesforce Customer Support.

1. From Setup, in the Quick Find box, enter Discovery Framework, and then select **General Settings**.
2. Turn on **Import or Export**.

We recommend that you deploy and retrieve Discovery Framework standard objects through the Metadata and Tooling API by enabling the Omnistudio Metadata setting in your org.

## Import Data Into Salesforce

When you’re ready to import assessment questions, assessment question sets, and assessment question versions into Salesforce, a multitude of options is available. For example, you can import data from any program that saves data in a comma-delimited text format (.csv).

#### See Also

- [Enable Omnistudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&type=5&language=en_US)
- [_Industries Common Resources Developer Guide_: Discovery Framework Metadata API Types](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/discovery_framework_metadata_api_parent.htm)
- [Salesforce Data Import](https://help.salesforce.com/s/articleView?id=xcloud.importing.htm&type=5&language=en_US)
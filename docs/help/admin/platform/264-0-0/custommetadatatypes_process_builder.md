---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70bb1e13f7ce450db2001f83d719c77413e9cb723690176c4e757a3a4d51c6f8
title: Custom Metadata Types and Process Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_process_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_process_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2e9c37e34fb2730103c238e60b9bc3dc41ccc6fb03e78d98c17f75a9813fbb9
description: Reference custom metadata type records from a Process Builder formula to automate your business processes, reusing functionality that you define. To change a value, you can update it in the custom metadata type instead of in your process and any hard-coded formulas that your process uses.
products:
  - Salesforce Platform
release: "264"
---
# Custom Metadata Types and Process Builder

Reference custom metadata type records from a Process Builder formula to automate your business processes, reusing functionality that you define. To change a value, you can update it in the custom metadata type instead of in your process and any hard-coded formulas that your process uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions
            </p>
            <p style="margin-bottom:0;">You can create, edit, and delete custom metadata type
              records from installed packages in: <strong>Group</strong> and <strong>Professional</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_example.png)

Example Let’s say that you want to send an email or trigger some other action when the amount in the Account object’s Annual Revenue field is greater than $100,000.

- (1) Create a custom metadata type.
- (2) Create a custom field for your type named Minimum Revenue.
- (3) Create a record for your type, and name it FY20.
- (4) Reference the custom metadata record in Process Builder.
    
    ```
    $CustomMetadata.CustomMetadataTypeAPIName.RecordAPIName.FieldAPIName
    ```
    
    Use the correct suffixes. For the custom metadata type, use `__mdt`. For fields, use `__c`. Records require no suffix. Your formula might look like this one.
    
    ```
    [Account].AnnualRevenue  > $CustomMetadata.Annual_Revenue__mdt.Annual_Revenue.Minimum_Revenue__c
    ```
    
    If the minimum revenue amount changes, edit the custom metadata record rather than your process.

#### See Also

- [Process Formula Limitations](https://help.salesforce.com/s/articleView?id=platform.process_criteria_formula.htm&type=5&language=en_US)
- [Custom Metadata Types](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_overview.htm&release=264.0.0&type=5 "You can create your own declarative developer frameworks for internal teams, partners, and customers. Rather than building apps from data, you can build apps that are defined and driven by their own types of metadata. Metadata is the information that describes the configuration of each customer’s organization.")
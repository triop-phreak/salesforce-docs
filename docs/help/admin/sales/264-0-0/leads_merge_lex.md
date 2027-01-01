---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32e3e6a97fc8186a577f601f2125a0d1fd4c99a90d2bd2d3cb751446b28bac2c
title: Merge Duplicate Leads in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/leads_merge_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.leads_merge_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ea458e4be1ceaf238f2ebd191e58065381f772aafd2ffe67258857eaa1987a9
description: Work only the prospects that matter. Merge duplicate leads using Lightning Experience.
products:
  - Sales Cloud
release: "264"
---
# Merge Duplicate Leads in Lightning Experience

Work only the prospects that matter. Merge duplicate leads using Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Pro Suite</strong>, and <strong>Developer</strong> Editions with Sales</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note If duplicate leads aren’t getting flagged, see “Standard Contact Matching Rule and Standard Lead Matching Rule” in Salesforce Help to learn how Salesforce identifies duplicate records. Work with your Salesforce admin to fine-tune your matching rules if necessary.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53874e91">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53874e91 ">To view leads:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53874e91 ">Read on leads</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53874e91 ">To merge leads:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53874e91 ">Delete on leads</td>

          </tr>
        </tbody>
      </table>

1. Choose a lead record. A message tells you if duplicates exist for that record. To see them, click **View Duplicates**.
2. Choose up to three lead records to merge. Click **Next**.
3. Choose one lead record as the principal, and choose the field values that you want to keep. Click **Next**.
    
    ![A lead with a potential duplicate, with option to choose field values from each](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/leads/merge_leads_lex_step_2.png)
4. Confirm your choices and merge.

#### See Also

- [Standard Contact and Lead Matching Rule](https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_contact_rule.htm&type=5&language=en_US)
- [Things to Know About Matching Rules](https://help.salesforce.com/s/articleView?id=sales.matching_rules_overview.htm&type=5&language=en_US)
- [Retain Recently Updated Data Privacy Records for Merged Leads and Contacts](https://help.salesforce.com/s/articleView?id=sales.contacts_merge_retain_recent_privacy_record.htm&release=264.0.0&type=5 "Associate the most recently updated data privacy record whenever you merge duplicate leads and contacts.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b3992ceca12f21550200fafdd859d4474bf93d92c28f952a7f2f8c64bb1676b
title: Merge Duplicate Leads in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/leads_merge_classic.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.leads_merge_classic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a1956a7583faed72ce789a63d4497c352da6a84e4ccc907fcf9f5af825c9644
description: Work only the prospects that matter. Merge duplicate leads using Salesforce Classic.
products:
  - Sales Cloud
release: "264"
---
# Merge Duplicate Leads in Salesforce Classic

Work only the prospects that matter. Merge duplicate leads using Salesforce Classic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Pro Suite</strong>, and <strong>Developer</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10886e88">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10886e88 ">To view leads:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10886e88 ">Read on leads</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10886e88 ">To merge leads:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10886e88 ">Delete on leads</td>

          </tr>
        </tbody>
      </table>

1. Select a lead record.
2. Click **Find Duplicates**.
3. Select up to three leads in the matching leads list that you want to merge.
    
    You can’t merge a converted lead with other converted leads. At least one of the records must be a lead that hasn’t been converted.
    
    If you want, enter a new lead name or company and click **Search** to find another lead to merge. Salesforce performs a phrase search for matches in the Name and Company fields. It also considers an implied wildcard after any entry. Search results include matches for any fields you enter. For example, you enter _Bob Jones_ who works at _Acme_. Search results include anyone named _Bob Jones_ at any company and any lead with _Acme_ as a company.
4. Click **Merge Leads**.
5. Select one lead record as the principal. Salesforce retains any data from hidden or read-only fields in the principal record. If you have the Edit Read Only Fields permission, you can select which read-only fields to retain. Hidden fields don’t appear during the merge process.
    
    If you’re merging a converted lead, the principal record must be a lead that hasn’t been converted.
6. Select the fields that you want to retain from each record.
7. Click **Merge**.
8. Click **OK**.

#### See Also

- [Standard Contact and Lead Matching Rule](https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_contact_rule.htm&type=5&language=en_US)
- [Things to Know About Matching Rules](https://help.salesforce.com/s/articleView?id=sales.matching_rules_overview.htm&type=5&language=en_US)
- [Retain Recently Updated Data Privacy Records for Merged Leads and Contacts](https://help.salesforce.com/s/articleView?id=sales.contacts_merge_retain_recent_privacy_record.htm&release=264.0.0&type=5 "Associate the most recently updated data privacy record whenever you merge duplicate leads and contacts.")
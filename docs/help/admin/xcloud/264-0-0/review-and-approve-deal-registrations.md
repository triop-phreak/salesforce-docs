---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23ccc1a9519d1ed8e4f72514d0ce4cb4ced46c5eaec5f5355083dafd164ea1e0
title: Review and Approve Deal Registrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/review-and-approve-deal-registrations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.review-and-approve-deal-registrations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42c45df3e0113087354ffc6041244cb7bf523d3b57103ebeabf22982d15f02c5
description: As a channel manager, review submitted deal registrations from Leads, check duplicates, and approve or reject each deal with Orchestration Work Guide.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Review and Approve Deal Registrations

As a channel manager, review submitted deal registrations from Leads, check duplicates, and approve or reject each deal with Orchestration Work Guide.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Partner Cloud with Deal Registration for Partners enabled in Salesforce Go.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d14657e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14657e58 ">View and edit deal registration leads</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14657e58 ">Edit on Leads</td>

          </tr>
        </tbody>
      </table>

Complete [Set Up Partner Deal Registration](https://help.salesforce.com/s/articleView?id=xcloud.setup-partner-deal-registration.htm&release=264.0.0&type=5 "Enable Partner Deal Registration and complete required manual configuration for lead statuses, lead process, record type assignment, and user experiences.").

1. From the Leads tab, filter records by your Deal Registration lead record type.
2. Open a submitted deal registration lead.
3. Review deal details and inspect Potential Duplicates for matching records.
4. Use Orchestration Work Guide to approve or reject the deal.
5. Confirm lead status and partner notification outcome.

Approved deals are eligible for conversion to opportunities. Rejected deals remain in Salesforce for audit history.
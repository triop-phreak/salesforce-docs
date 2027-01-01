---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79b1726c565d1e31b079c50906651d8ebbb1a51980a1191a0d45fb7710a3a121
title: How Are Leads and Opportunities Modeled in Financial Services Cloud?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_model_leads.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_leads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98fc8ff471a6aab7d44cabcb9e9c45892506d62da99198afe532ca1a8e494ac4
description: Standard objects record details about new customer leads and the opportunities to provide customers with new products.
products:
  - Financial Services
release: "264"
---
# How Are Leads and Opportunities Modeled in Financial Services Cloud?

Standard objects record details about new customer leads and the opportunities to provide customers with new products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Using the Referral record type on the Lead object, users can create and automatically route referrals based on a customer’s expressed interest.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Many other standard Salesforce objects are used to provide the features of Financial Services Cloud. You can explore the full Salesforce data model using [schema builder](https://help.salesforce.com/articleView?id=schema_builder.htm&type=0&language=en_US) or learn more from [Salesforce Architects](https://architect.salesforce.com/).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179892e81">Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179892e84">Standard or Custom</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179892e87">Represents</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d179892e90">Record Types</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d179892e81 ">Lead</td>

          <td data-label="Standard or Custom" class="slds-cell-wrap" style="vertical-align:top;" headers="d179892e84 ">Standard</td>

          <td data-label="Represents" class="slds-cell-wrap" style="vertical-align:top;" headers="d179892e87 ">Details of leads provided by customers, employees, and associates.</td>

          <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d179892e90 ">
            <ul>
              <li>General</li>

              <li>Referral</li>

              <li>Retirement Planning</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d179892e81 ">Opportunity</td>

          <td data-label="Standard or Custom" class="slds-cell-wrap" style="vertical-align:top;" headers="d179892e84 ">Standard</td>

          <td data-label="Represents" class="slds-cell-wrap" style="vertical-align:top;" headers="d179892e87 ">Details of the opportunities to sell customers new products or services.</td>

          <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d179892e90 ">
            <ul>
              <li>General</li>

              <li>Opportunity (Wallet Share)</li>

              <li>Retirement Planning</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>
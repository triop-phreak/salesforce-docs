---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c27a86e766ab32fa048e06fdf1f421fac4d157b459c1c041c92d340e19857f3
title: Setup with Agentforce Usage Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a85717956651c8208670a513e6b38c10cb95c790c2670dd8e1be4ca87e5f5f18
description: Setup with Agentforce uses generative AI and Data 360 to ingest, store, and process data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Setup with Agentforce Usage Model

Setup with Agentforce uses generative AI and Data 360 to ingest, store, and process data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

Salesforce orgs with the Flex Credits add-on are allocated 500 free Setup agent actions per month across all users in the org. This limit resets on the first of the month.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This limitation is contractual in nature and may not be enforced in the Services as a technical matter. Customers are responsible for reviewing usage and enforcing such limitations, and Salesforce may audit usage at any time through the Services.

In Salesforce orgs that don't have the Flex Credits add-on, Einstein requests are consumed, and there are no free Setup actions.

Setup with Agentforce consumes Data 360 credits. You’re billed in these Data 360 categories when you use Setup with Agentforce. Work with your Salesforce account team to confirm license availability and plan credit usage. For more information, see [Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197707e88">Digital Wallet Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197707e91">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d197707e94">Usage Type Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d197707e88 ">Data Services</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d197707e91 ">Internal Data Pipeline</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197707e94 ">
              <p>Usage is calculated based on the number of rows of structured data ingested from
                Salesforce via the Salesforce CRM connector, Marketing Cloud connector, Commerce Cloud
                connector, and Marketing Cloud Personalization connector.</p>
              <p style="margin-bottom:0;">As of August 7, 2025, usage of
                this type is included with Data 360 and doesn't consume credits. For details, see <a href="https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2025_idp_free.htm&amp;release=256&amp;type=5&amp;language=en_US" target="_blank">Ingest Salesforce Data into Data Cloud for
                  Free</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d197707e88 ">Data Services</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d197707e91 ">Batch Data Transforms</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197707e94 ">
              <p>Usage is calculated based on the higher of the number of rows read or number of rows
                written.</p>
              <p style="margin-bottom:0;">For incremental batch data transforms, after the first time a transform runs,
                usage is based on the number of rows that have changed since the previous run.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Digital Wallet Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d197707e88 ">Data Services</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d197707e91 ">Data Queries</td>

            <td data-label="Usage Type Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d197707e94 ">
              <p>Usage is calculated based on the number of records processed.</p>
              <p style="margin-bottom:0;">The count of records
                processed depends on the structure of a query as well as other related factors such as the
                total number of records in the objects being queried.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Salesforce Help: _Flex Credits Billable Usage Types_](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US)
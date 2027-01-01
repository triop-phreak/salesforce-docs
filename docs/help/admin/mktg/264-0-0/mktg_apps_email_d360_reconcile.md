---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0477c4e7992230a4ff8ff6e1c6ec618c9a9672529a3a592f5eeeffc2841d93ee
title: Reconcile Ingested Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_email_d360_reconcile.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_d360_reconcile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 436142e83a7728898fb143c67a94eba641651fbb869e367355b6ce02c0019ede
description: Data 360 helps translate mismatched information into a standardized format that's used to build a unified customer profile. The three underlying reconciliation processes deliver that outcome are harmonization, normalization, and Identity Resolution.
products:
  - Marketing
release: "264"
---
# Reconcile Ingested Data

Data 360 helps translate mismatched information into a standardized format that's used to build a unified customer profile. The three underlying reconciliation processes deliver that outcome are harmonization, normalization, and Identity Resolution.

For example, say that your company maintains three systems that collect customer data. First name and phone number labels and formats vary, as shown.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2940e39">System 1</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2940e42">System 2</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2940e45">System 3</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="System 1" class="slds-cell-wrap" style="vertical-align:top;" headers="d2940e39 ">
            <p>First Name: <code>Subscriber_FName</code></p>
            <p style="margin-bottom:0;">Phone Number: <code>555-0199</code></p>
          </td>

          <td data-label="System 2" class="slds-cell-wrap" style="vertical-align:top;" headers="d2940e42 ">
            <p>First Name: <code>FirstName</code></p>
            <p style="margin-bottom:0;">Phone Number: <code>(555) 555-0199</code></p>
          </td>

          <td data-label="System 3" class="slds-cell-wrap" style="vertical-align:top;" headers="d2940e45 ">
            <p>First Name: <code>customer_first_name</code></p>
            <p style="margin-bottom:0;">Phone Number: <code>+15555550199</code></p>
          </td>

        </tr>
      </tbody>
    </table>

Because each system uses a different fieldname and value format, a computer can't match or relate them. When these fields are treated like different fields, you're left with a fragmented, messy view of the customer.

See Video: [Unlock Data with Data 360](https://salesforce.vidyard.com/watch/K4yzaAprouprVEhxEPjwgr)

## How Reconciliation Helps You

Comprehensive, structured data helps your business in a few ways. Instead of fragmented, siloed data, you get access to a comprehensive customer view. When you activate data, such as with a segment or recommendation, you're confident that the underlying data is robust, clear, and new.

## How Reconciliation Works

Reconciliation processes are driven by different tasks in Data 360. Harmonization takes place as part of data modeling and mapping. In this step, you compare datasets to match related fields, such as "LastName" and "Surname." Map Data Lake Objects (DLO) fields to Data Model Objects (DMO) on the Data Model tab.

Identity resolution and normalization tidy up datasets, hiding duplicates and anomalies. An admin creates identity resolution rulesets to define how Data 360 can identify records that relate to the same person.

These processes tidy up and structure data, so that systems and users can find the right data quickly.

See Trailhead: [Get to Know Unified Profiles](https://trailhead.salesforce.com/content/learn/modules/data-and-identity-in-salesforce-cdp/get-to-know-unified-profiles).
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fbf1939926c6fbda26bc265b0d441bf932f8b7d29c18fe41dcb0934fa7cbdc1
title: Create a Compliance Policy Clause and a Compliance Policy Clause Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_create_policy_clause_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_create_policy_clause_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12b5f4af9d7531604246cd156cfb1aee34848bd5477e3e7abecc2a270aafd4a8
description: Capture specific provision or section within a compliance policy. Create compliance policy clause records and store details such as name, description, associated regulation, and parent regulation clause.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Compliance Policy Clause and a Compliance Policy Clause Version

Capture specific provision or section within a compliance policy. Create compliance policy clause records and store details such as name, description, associated regulation, and parent regulation clause.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d2921e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2921e67 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2921e67 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

For every compliance policy clause record you create, a corresponding compliance policy clause version record automatically gets created to ensure version control and traceability. When capturing policy updates, always create a new compliance policy clause version record to track changes over time.

1. From the App Launcher, find and select **Process Compliance Navigator**.
2. From the navigation bar, select **Compliance Policy Clauses**.
3. Click **New**.
4. Enter a name and description for the compliance policy clause.
5. Specify details such as the compliance policy and the parent compliance policy clause.
6. Add comments and reference document links, if necessary.
7. Click **Save & Next**.
8. In the Edit Compliance Policy Clause Version window, specify details such as the clause text, change summary, and the validity period of the compliance policy clause version.
    
    For every compliance policy clause you create, a corresponding compliance policy clause version is automatically created in draft status to ensure version control and traceability.
9. Save your changes.

The compliance officer maps compliance policy clause versions to compliance policy version.
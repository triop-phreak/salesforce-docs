---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc79840696226d8a10c918cf9677a8d544229d2a031d5f125ee1f3030b2f3719
title: Create a Regulation Clause and a Regulation Clause Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_create_regulation_clause_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_create_regulation_clause_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18debc7b6c2d794f5b870e8f1b99051e842ebdd8bf56d4fb9d4b5c27ce660346
description: Store granular details of every provision or section within a regulation. Create regulation clause records and capture information such as name, description, associated regulation, and parent regulation clause. You can also add comments and references to supporting documents to provide comprehensive information and context.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Regulation Clause and a Regulation Clause Version

Store granular details of every provision or section within a regulation. Create regulation clause records and capture information such as name, description, associated regulation, and parent regulation clause. You can also add comments and references to supporting documents to provide comprehensive information and context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d2653e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2653e67 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2653e67 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

For every regulation clause record you create, a corresponding regulation clause version record automatically gets created to ensure version control and traceability. When capturing regulation amendments, always create a new regulation clause version record to track changes over time.

1. From the App Launcher, find and select **Process Compliance Navigator**.
2. From the navigation bar, select **Regulation Clauses**.
3. Click **New**.
4. Enter a name and description for the regulation clause.
5. Specify details such as the regulation and the parent regulation clause.
6. Add comments and reference document links, if necessary.
7. Click **Save & Next**.
8. In the Edit Regulation Clause Version window, specify details such as the clause text, change summary, and the validity period of the regulation clause version.
    
    For every regulation clause you create, a corresponding regulation clause version is automatically created in draft status to ensure version control and traceability.
9. Save your changes.

The compliance officer maps regulation clause versions to regulation version.
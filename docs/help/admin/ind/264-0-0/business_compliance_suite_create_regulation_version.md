---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d165dbbd652308e5ef0369968a0fb8c18ea2fe9a280fd15f6b50b68d27e45bf2
title: Create a Regulation and a Regulation Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_create_regulation_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_create_regulation_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca85ce6ef0f6735deca94c465ccf94629d895b4afbc7d258130b6b4599ac8bbe
description: Capture regulation details such as the authority issuing a regulation, domains covered by a regulation, applications that are impacted, and links to official documents for quick reference. You can also assign a regulation manager who is responsible for ensuring compliance with the regulation.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Regulation and a Regulation Version

Capture regulation details such as the authority issuing a regulation, domains covered by a regulation, applications that are impacted, and links to official documents for quick reference. You can also assign a regulation manager who is responsible for ensuring compliance with the regulation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d6420e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6420e67 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6420e67 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

To maintain version control and traceability, a regulation version record is automatically created when you create a regulation record. You can specify the status and the time frame for which the regulation version is effective. Additionally, you can store a summary of revisions made to the regulation version over time and include links to related official documents. To track changes over time, always create a new regulation version record when capturing a regulation amendment.

1. From the App Launcher, find and select **Process Compliance Navigator**.
2. From the navigation bar, select **Regulations**.
3. Click **New**.
4. Enter a name and description for the regulation.
5. Specify details such as regulatory authority, usage type, scope, and regulation manager.
6. Add comments and reference document links, if necessary.
7. Click **Save & Next**.
8. In the Edit Regulation Version window, specify details for the regulation version such as the effective from and to dates, change the summary, and add links to the reference document list.
    
    A regulation version is automatically created in draft status for each regulation record that you create.
9. Save your changes.

The compliance officer creates regulation clauses.
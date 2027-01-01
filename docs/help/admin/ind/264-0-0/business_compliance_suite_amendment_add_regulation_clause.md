---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8888ad8b37c1b71acd87456e3d9a970e9fb989980b14149fb91744ce01bc6092
title: Add a Regulation Clause to Existing Regulation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_amendment_add_regulation_clause.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_amendment_add_regulation_clause.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcf603a05059f6d7e6af4f0dde1989545efccf6bd113cb9ebdd4ff13c893b989
description: When new clauses or provisions are introduced as part of regulation amendments, add them to regulations repository. Your compliance officers can add a new regulation clause by cloning an existing regulation version, creating a new clause, and associating it with the cloned regulation version. When you clone regulation version, all its associated mappings with the regulation clause versions and business processes are retained.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add a Regulation Clause to Existing Regulation

When new clauses or provisions are introduced as part of regulation amendments, add them to regulations repository. Your compliance officers can add a new regulation clause by cloning an existing regulation version, creating a new clause, and associating it with the cloned regulation version. When you clone regulation version, all its associated mappings with the regulation clause versions and business processes are retained.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d12284e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12284e67 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12284e67 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Clone the regulation version record to add a new regulation clause.
    1. From the App Launcher, find and select **Regulation Versions**.
    2. Open the required regulation version record page and navigate to the quick actions menu.
    3. Click **Clone**.
    4. For the cloned regulation version, specify details such as changes summary and effective time period.
    5. Save your changes.
        
        When you clone a regulation version record, all the associated mappings with regulation clause versions are retained in the cloned regulation version.
2. Create a record for the regulation clause and associate its version with the regulation version after you clone.
    1. Open the record page of the cloned regulation version.
    2. Go to Regulation Version Regulation Clause Versions on the Related tab, and then click **New**.
        
        A modal for New Regulation Version Regulation Clause Version appears.
    3. Click the Regulation Clause Version field and select **New Regulation Clause Version**.
        
        Next, a modal for New Regulation Clause Version appears.
    4. Click Regulation Clause field and select **New Regulation Clause**.
        
        Next, a modal for the New Regulation Clause appears.
    5. Enter a name and description for the regulation clause.
    6. Specify details such as the regulation and the parent regulation clause.
    7. Add comments and reference document links, if necessary.
    8. Click **Save** and a modal for New Regulation Clause closes. You’re now back to the New Regulation Clause Version modal.
    9. Specify details such as the clause text, change summary, and the validity period for the regulation clause version.
    10. Select status as Draft and click **Save**. You’re now back to the New Regulation Version Regulation Clause Version modal.
    11. Save your changes.
3. Publish the regulation version that you cloned in step 1. When you publish the cloned regulation version, all associated regulation clause version records also get published. Explore about the scenarios and rules governing the [Transition Criteria for Regulation Record Status](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_regulation_version_transition.htm&release=264.0.0&type=5 "Learn about the scenarios and rules governing the status transition of Regulation Version and Regulation Clause Version records.").
    1. From the App Launcher, find and select **Regulation Versions**.
    2. Open the required regulation version record page and navigate to the Details tab.
    3. Update the status to **Published**.
    4. Save your changes.
4. As the effective date for the cloned regulation version approaches, the compliance officer can activate it and retire the previous regulation version record.
    1. From the App Launcher, find and select **Regulation Versions**.
    2. Open the record page of the active regulation version that you want to retire.
    3. Go to the quick actions menu and click **Retired**.
    4. Save your changes.
    5. Open the record page of the regulation version that you’ve just published.
    6. Go to the quick actions menu and select **Activate**.
    7. Click **Activate**.
    8. Save your changes.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f72ae4085b35ec8d0c160617186873cf2450d7309f48d6386fcb5bc882093090
title: Conduct a Dynamic Assessment for an Inspection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_complete_inspections_using_dynamic_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_complete_inspections_using_dynamic_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccefd9b6c4325e1b91ec699861748b11c806b5b6048e525741bac33b6c176fe4
description: Complete accurate, consistent, and complex evaluations for regulatory inspections by using a Dynamic Assessment.
products:
  - Public Sector
release: "264"
---
# Conduct a Dynamic Assessment for an Inspection

Complete accurate, consistent, and complex evaluations for regulatory inspections by using a Dynamic Assessment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115882e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115882e58 ">To conduct a Dynamic Assessment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115882e58 ">
              <p>Dynamic Assessment Access permission set</p>
              <p>AND</p>
              <p>Action Plans permission set</p>
              <p>AND</p>
              <p>Industries Assessment permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115882e58 ">To access business license applications, individual applications, and public
              complaints:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115882e58 ">Public Sector Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115882e58 ">To access inspection-related objects and features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115882e58 ">Public Sector Access OR Public Sector Field Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115882e58 ">To conduct a visit-based Dynamic Assessment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115882e58 ">Industries Visit</td>

          </tr>
        </tbody>
      </table>

To conduct a dynamic assessment for an inspection using the Public Sector: Inspection Management mobile app, your mobile device must have an active internet connection.

Dynamic Assessments guide you through a series of omni assessment tasks whose steps incorporate conditional logic, so you ask the right questions and conduct complete, thorough, and accurate evaluations of sites, circumstances, and applicants.

Here’s how to complete a Dynamic Assessment for an inspection, such as a fire safety inspection, for a business license application.

1. In the Public Sector: Inspection Management app, from the App Launcher, find and select **Business License Applications**.
2. Select a record.
3. On the Assessments tab, click the first omni assessment task to perform.
4. Answer the questions.
5. When you finish a task, click **Mark as Complete**.
    
    If you’re conducting a Dynamic Assessment for an inspection, a grantmaking audit, or an investigative case and your admin has configured it, a regulatory code violation is created when the inspector or other user selects Fail for a question’s compliance status.
6. To see if code violation records were created, look at the Regulatory Code Violations related list on the Assessment Question Version record page.
7. To see assessment question responses, do either of the following.
    - On the business license application or visit record, on the Assessments tab, click a task to see its questions and responses.
    - From the App Launcher, find and select **Assessments**. Select an assessment and, on the Related tab, look at the Assessment Question Responses related list.
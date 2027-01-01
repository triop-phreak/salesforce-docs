---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2313a9447188610ead2ada11b1ab74dcd9f0b77040db1ee9c52ab75bce03431
title: Resubmit Failed Responses to CDP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_resubmit_cdp_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_resubmit_cdp_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0704fcf12a251946e6f8bb67fba2ef599b16116dc3d22f5172f8380d8ec0c09b
description: To ensure complete and accurate data submission, enhancing compliance and data integrity, resubmit any failed responses to CDP. For 2025, Net Zero Cloud objects are updated to gather the latest climate change data. Use the audit-grade data to manually populate the online CDP report.
products:
  - Net Zero
release: "264"
---
# Resubmit Failed Responses to CDP

To ensure complete and accurate data submission, enhancing compliance and data integrity, resubmit any failed responses to CDP. For 2025, Net Zero Cloud objects are updated to gather the latest climate change data. Use the audit-grade data to manually populate the online CDP report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the <span>Net Zero Cloud</span> Growth license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d15836e78">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15836e78 ">To use the Disclosure and Compliance Hub:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15836e78 ">Disclosure and Compliance Hub User permission set</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15836e78 ">To generate disclosure documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15836e78 ">
              <p>Omnistudio Admin permission set</p>
              <p>OR</p>
              <p>Omnistudio User permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">DocGen Designer permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15836e78 ">To create, read, edit, and delete data in custom objects for electronic
              submission of disclosure reports to CDP:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15836e78 ">Manage Custom Objects for Reporting to CDP</td>

          </tr>
        </tbody>
      </table>

Confirm that your admin installed the Net Zero Cloud Disclosures For CDP managed package. See [Install Net Zero Cloud Disclosures Managed Packages](https://help.salesforce.com/articleView?id=netzero_admin_install_disclosures_managed_packages.htm&language=en_US).

1. From the App Launcher, find and select **Disclosure and Compliance Hub**.
2. Open the CDP disclosure record and go to the CDP Submission Feedback tab.
3. To review questions with feedback from CDP, expand the sections and click the edit link.
4. Edit each response, and save it.
5. Click **Resubmit to CDP**.
    
    All responses in the Ready to Submit status are resubmitted to CDP.
6. To review and complete the submission, go to the CDP portal and submit the responses.
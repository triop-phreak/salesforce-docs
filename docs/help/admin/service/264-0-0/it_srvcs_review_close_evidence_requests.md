---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57e1e4b1d117f15da30ceab225b42f9ea5c9306428c4fe526b77c30daef2b982
title: Review and Close Evidence Requests for IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_review_close_evidence_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_review_close_evidence_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5210dada7dbaff934d6a37f765b78363f822010124bf47ba28861bafc94db83f
description: Verify submitted evidence artifacts by previewing files, checking completeness, and setting each artifact's status to Accepted or Rejected. Once all artifacts are verified, mark the evidence request as Accepted to close out the request.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Review and Close Evidence Requests for IT Compliance

Verify submitted evidence artifacts by previewing files, checking completeness, and setting each artifact's status to Accepted or Rejected. Once all artifacts are verified, mark the evidence request as Accepted to close out the request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107165e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107165e74 ">To review and verify evidence artifacts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107165e74 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

Reviewing evidence is the quality control gate in the audit workflow. Artifacts submitted by fulfillers move to **Submitted** status and wait for a compliance reviewer to inspect them. Reviewers preview the files inline, confirm the evidence meets the request's acceptance criteria, and either accept the artifact or reject it with feedback explaining what needs to be corrected.

1. From the App Launcher, open the **Evidence Hub** app and go to the **Compliance Evidence Requests** tab.
2. Open the evidence request you want to review.
3. Go to the **Artifacts** tab and open an artifact with status **Submitted**.
4. Preview the attached files to verify the evidence.
    1. Go to the **Files** tab on the artifact record.
    2. Open a file to launch the evidence artifact previewer.
        
        The file renders inline in the previewer dialog. You can navigate multi-page documents, zoom images, and play video files without downloading them.
    3. Review the file's content against the original evidence request instructions to confirm the artifact satisfies the requirement.
    4. Close the previewer and repeat for each file attached to the artifact.
5. Set the artifact verification status based on your review.
    - If the artifact is complete and accurate, set **Status** to **Verified - Accepted**. The artifact record and all attached files lock immediately. No further edits are allowed. The artifact is now part of the official audit record and external auditors can review it with confidence that it hasn't been altered since your verification.
    - If the artifact is incomplete or incorrect, set **Status** to **Verified - Rejected** and fill in the **Observation Statement** field. Explain clearly what's missing or incorrect so the fulfiller knows exactly how to fix the issue. If notifications are configured, the fulfiller receives a notification with your feedback. They can create a new artifact or correct the existing one and resubmit for review.
6. Repeat steps 3 through 5 for each artifact linked to the evidence request.
7. Once all artifacts on the request are verified and accepted, mark the evidence request as accepted.
    1. Open the evidence request record.
    2. Set **Status** to **Accepted**.
        
        All linked artifacts remain locked, and the request is ready for external audit review.

![Example: reviewing evidence for an offboarding SLA audit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example: reviewing evidence for an offboarding SLA audit

Rachel Anderson, an IT compliance analyst at Cumulus Bank, is reviewing the **End-to-End Offboarding SLA Report (Access Revocation)** evidence request. She opens the first artifact, **HRIS (Workday) Employee Termination Log (Last 30 Days)**, and clicks the Files tab. Opening the attached PDF launches the evidence artifact previewer. Rachel scans the termination log and confirms that the official termination dates and IT system deactivation timestamps align, proving that access was revoked within the 24-hour SLA. She closes the previewer and sets the artifact status to **Verified - Accepted**. The artifact and the PDF lock immediately.

Moving to the second artifact, Rachel notices that the uploaded screenshot is blurry and doesn't clearly show the identity provider's user status. She sets the artifact status to **Verified - Rejected** and fills in the **Observation Statement**: **Screenshot resolution is too low to confirm user suspension. Please resubmit with a clear screenshot showing the user's status and the suspension timestamp.** The fulfiller receives Rachel's feedback and uploads a corrected screenshot.

After verifying all four artifacts on the request and accepting each one, Rachel opens the parent evidence request and sets its status to **Accepted**. The request closes out, and the audit program manager can see on the audit's Evidence tab that this phase of the audit is complete.

External auditors with read access to the compliance records can now review the verified artifacts. Because the artifacts are locked at the moment of verification, the evidence external auditors see is exactly what your compliance team accepted, preserving the chain of custody through the audit lifecycle.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 334074316db75c06df94536f377c12154353b50902208f95b570c8074f5bc183
title: View and Sign Electronic Signature Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_digital_verification_view_pending_signatures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_digital_verification_view_pending_signatures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a28ac570c1fa7f8883d6abe094e7155469f3b76116f3bea33676ff9d29b2a889
description: The Pending Signatures section of a page lists electronic signature records that are ready for you to sign.
products:
  - Life Sciences
release: "264"
---
# View and Sign Electronic Signature Records

The Pending Signatures section of a page lists electronic signature records that are ready for you to sign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179710e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179710e58 ">To view and sign electronic signatures:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179710e58 ">
              <p>Health Cloud Advanced Therapy Orchestration permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Chain of
                Custody User permission set</p>
            </td>
          </tr>
        </tbody>
      </table>

Each record includes the signature request date and a link to the reference record.

1. From the Pending for You tab, click the name of the electronic signature record.
2. Select a line item that’s marked as ready for signing.
3. In Signing Action, select **Approve** or **Reject**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important If you select Reject, the status changes to Rejected - Open. Generate a new electronic signature record for the reference record. When you approve the new record, change the status of the original record to Rejected - Closed to mark the signature trail as complete.
4. Enter comments about your signing reason.
5. Enter your location.
6. Enter your login Id and password, which are your CRM credentials. Your credentials represent your digital signature.
7. Click **Authenticate**.
8. Click **Finish**.
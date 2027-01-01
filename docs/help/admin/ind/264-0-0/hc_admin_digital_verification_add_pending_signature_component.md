---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8507bc0426fba9de90ffd786996fc3457d4a40aed19f00b38ae397f9949747dc
title: Add the Pending Signature Component to a Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_digital_verification_add_pending_signature_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_verification_add_pending_signature_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbadfa96c92d51591642fc4bc54fcd941c77b8fb0d9e7fb479a8b11eb881a6ad
description: Help users track when records are ready for their signature by adding the Digital Verification List component to the Home page or a record page such as the Care Program Enrollee record page. Users can view a list of digital verifications that either require signatures or are rejected but still open.
products:
  - Life Sciences
release: "264"
---
# Add the Pending Signature Component to a Page

Help users track when records are ready for their signature by adding the Digital Verification List component to the Home page or a record page such as the Care Program Enrollee record page. Users can view a list of digital verifications that either require signatures or are rejected but still open.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162567e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162567e58 ">To update a page in Lightning App Builder:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162567e58 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

When you add the component to the Home page, users see every signature trail that requires their signatures. On a record page, users see only the signature trails related to the record.

1. In Setup, in the Quick Find box, enter Lightning App Builder, then select **Lightning App Builder**.
2. Select the page where you want to add the component, and then click **Edit**.
3. From the Standard list of components, drag the Digital Verification List component onto an editable part of the page.
4. Save your changes.
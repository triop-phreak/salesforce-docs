---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ad125d31cc273b4fdc6304e0dc6d75a5b0d9680a3bade83a1fcbb354774e69a
title: Electronic Signatures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_digital_verifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_verifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfb6b6ec3136d6a8c2412b2282baf7b7650ebc0b415b2bb04c0b33966d29b6b8
description: Reduce turnaround time by managing electronic signatures in Salesforce using Digital Verifications. Set up signature trails for records or workflows that require users to verify key updates.
products:
  - Life Sciences
release: "264"
---
# Electronic Signatures

Reduce turnaround time by managing electronic signatures in Salesforce using Digital Verifications. Set up signature trails for records or workflows that require users to verify key updates.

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
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Salesforce's Electronic Signature feature provides 21 CFR Part 11-ready electronic signature functionality. You can set up and use the feature to comply with your own 21 CFR Part 11 compliance requirements.

Help users track when they need to digitally verify records by embedding a Pending Signature component anywhere in your org such as on the Home page, on a record detail page, on a tab, or in a Lightning web component or Salesforce Flow. Users can view a list of electronic signature records that are ready for signing or that are rejected but still open. Users can sign these records on the same device or different devices.

Each electronic signature record includes the signature request date and a link to the related reference record. Users approve or reject the update, add comments, enter their location, and enter their CRM user credentials.

A signature trail is complete when all signatures in the trail have a status of Completed or Rejected. You can add more status values for the signature trail and signature.

Here are examples of when you can use electronic signatures.

- Manage Chain of Custody of Advanced Therapies: A custody item related to a care program enrollee has three custody chain entries. Each custody chain entry has a signature trail. The electronic signature records in this trail appear on the care program enrollee’s record page when they’re ready for signing.
- Verify Documents: A non-disclosure agreement record is the parent reference record for a signature trail.

- **[Set Up Electronic Signatures](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_verification_setup.htm&release=264.0.0&type=5)**  
    Set up the Digital Verifications feature to manage electronic signatures in Salesforce rather than in a 3rd-party application.
- **[Create a Signature Trail](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_verification_create_signature_trail.htm&release=264.0.0&type=5)**  
    Create a signature trail that sets the number of required signatures and determines if designated verifiers must sign the records in a specific order. After you create the trail, configure the signature details.
- **[Define a Signature](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_verification_define_signature.htm&release=264.0.0&type=5)**  
    After you create a signature trail, define signature details such as the order of designated verifiers and whether designated verifiers belong to a user group or have a specific participant role. You also set the text for the pre- and post-signing reasons.
- **[Add the Pending Signature Component to a Page](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_verification_add_pending_signature_component.htm&release=264.0.0&type=5)**  
    Help users track when records are ready for their signature by adding the Digital Verification List component to the Home page or a record page such as the Care Program Enrollee record page. Users can view a list of digital verifications that either require signatures or are rejected but still open.
- **[Use Electronic Signatures](https://help.salesforce.com/s/articleView?id=ind.hc_digital_verifications.htm&release=264.0.0&type=5)**  
    With Digital Verification, you can sign electronic records to verify key record updates such as Chain of Custody events in Advanced Therapy Management. You use your CRM credentials to sign the records on the same device as the other signers or different devices.
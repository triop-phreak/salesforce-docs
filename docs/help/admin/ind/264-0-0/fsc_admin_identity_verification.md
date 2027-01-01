---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e16a4ca8542fdde83f4baddad5af2b5a26e48277cdb9b1c6a36214f766c51567
title: Caller Identity Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_identity_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_identity_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22e4470de7558dd287854124bddf1586565036b90f45fd8a41ac3058b8d5b99c
description: Verify the identity of a caller before you share any sensitive information with them. Organizations across the world are required to comply with regulations that help to ascertain the customer’s identity and provide protection from losses and fraud. Failure to follow these regulations has legal consequences. Organizations must ensure that any person who seeks confidential information must first prove their identity and access.
products:
  - Financial Services
release: "264"
---
# Caller Identity Verification

Verify the identity of a caller before you share any sensitive information with them. Organizations across the world are required to comply with regulations that help to ascertain the customer’s identity and provide protection from losses and fraud. Failure to follow these regulations has legal consequences. Organizations must ensure that any person who seeks confidential information must first prove their identity and access.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Caller Verification is available in Lightning Experience.</p>
            <p style="margin-bottom:0;">Available in:
              <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Financial institutions are required to comply with KYC (Know Your Customer) regulations to protect their customers from losses and fraud due to inappropriate and illegal fund transactions.

The details a person must provide to prove their identity vary depending on the business. For example, the call center agent can ask the person to confirm their social security number, birth date, or driver’s license number.

The person contacting the call center could be a genuine customer, a parent or guardian if the customer is a minor, an authorized representative of a customer. No matter who the caller is, if they want sensitive information, an agent must verify the caller’s identity first.

To use the Caller Identity Verification feature, customize the verification process to meet your specific business and legal requirements. Learn more about the verification flow templates so that you can configure the verification screen components according to your business requirements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To make Caller Identity Verification available to Financial Services Cloud users, assign the Industries Service Excellence permission set license.

To learn about the components of identity verification and how caller identity verification works, see [Identity Verification](https://help.salesforce.com/s/articleView?id=ind.fsc_identity_verification.htm&type=5&language=en_US).
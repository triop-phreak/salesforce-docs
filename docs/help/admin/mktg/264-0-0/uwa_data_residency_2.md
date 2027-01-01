---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1685e2bb7e540e90507fd5fdf2a0fcc43045747423a1ebae80670a715e6979ea
title: Choose Your Unified WhatsApp Data Residency
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/uwa_data_residency_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.uwa_data_residency_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6a9bf9c328856ec551a71e867ce9b67303fc196ea146693568439ac973824a4
description: Ensure industry and regulatory compliance by selecting the country where your Unified WhatsApp data is stored at rest. While you make your selection in Salesforce Setup, your data storage is managed by Meta. This step is required for companies that comply with GDPR regulations.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Choose Your Unified WhatsApp Data Residency

Ensure industry and regulatory compliance by selecting the country where your Unified WhatsApp data is stored at rest. While you make your selection in Salesforce Setup, your data storage is managed by Meta. This step is required for companies that comply with GDPR regulations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: </p>
              <ul>
                <li><strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for Service Cloud</li>

                <li><strong>Growth</strong> or <strong>Advanced</strong> Editions Marketing Cloud Next</li>

                <li><strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions for Marketing
                  Cloud Engagement</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Check Your Verification Requirement with Meta

Ensure that the phone number associated with your WhatsApp Business Account is verified.

1. Open WhatsApp Manager, and select your WhatsApp Business Account.
2. Select a phone number.
3. Select **Profile**, and look for a notification saying, **Phone number verification required**.
4. If the notification is present, select **Send verification code**, and proceed through verification of the number.

## Select a Data Region in Salesforce

1. In Setup, in the Quick Find box, enter Your Numbers, and select **Your Numbers**.
2. Select the Messaging Platform Key associated with the number you'd like to edit data residency for.
3. Deactivate any active capabilities.
4. In the **Data Residency Region (Meta)** dropdown, select a region.
5. When you see the green success message indicating that your region preference was saved, reactivate your capabilities.

Learn more in [Meta's documentation about local storage](https://developers.facebook.com/documentation/business-messaging/whatsapp/local-storage).
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b864923c2dc15652469d1002896acaeaa3b5b1fe1b779a6e3393a4b0e54888cd
title: Set Up Remote Signatures for Remote Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_set_up_signatures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_set_up_signatures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0fbf5c24b68f72ff73c6ac7a640b0d1550509757b634524befc945383a34e26
description: Enable your field reps to capture signatures from healthcare professionals (HCPs) during remote visits. Hosts can trigger requests to capture signatures for direct-to-practitioner products, samples, product discussions, or consent.
products:
  - Life Sciences
release: "264"
---
# Set Up Remote Signatures for Remote Engagement

Enable your field reps to capture signatures from healthcare professionals (HCPs) during remote visits. Hosts can trigger requests to capture signatures for direct-to-practitioner products, samples, product discussions, or consent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91488e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91488e68 ">To manage remote signature settings, compliance statement definitions, and email
              templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91488e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Remote signatures aren't supported for Microsoft Teams. Your users can capture remote signatures only when you use Twilio as the service provider for remote engagement sessions.

With remote signatures for products, meeting hosts can capture electronic signatures for the direct-to-practitioner products, samples, or product discussions that are added to the visit. When sales reps request signatures during the remote session, HCPs can review the added products and sign directly in their browser window or in the mobile app.

With remote signatures for consent, sales reps can access the consent page and request signatures during remote sessions. HCPs receive notifications in their browser. Then, they can review the consent topics, opt in or opt out, and provide an electronic signature without leaving the visit. The consent page stays private to the sales rep until the request is sent. After sending, the record locks until the HCP signs or declines, and unsigned requests expire when the session ends.

## Enable Remote Signatures

Turn on remote signatures in the Twilio Settings so that hosts can capture signatures during remote visits.

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select **Remote Engagement**, and then select **Twilio Settings**.
3. To enable hosts to capture signatures for direct-to-practitioner products, samples, or product discussions, select **Remote signatures**.
    
    Make sure that your org is set up for [product management](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management.htm&release=264.0.0&type=5 "In the Life Sciences industry, delivering value to customers—healthcare professionals, organizations, and patients—depends on making sure that the right products are available, accessible, and aligned with regulatory requirements. In Life Sciences Cloud, Product Management supports this goal by making it easier to configure, classify, and manage the products that your organization discusses, markets, sells, and distributes.").
4. To enable hosts to capture signatures for consent, select **Remote consent**.
    
    Make sure that your org is set up for [consent management](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management.htm&release=264.0.0&type=5 "Capture, synchronize, and honor the communication preferences of healthcare professionals across different subscription topics and channels. Use Consent Management to limit outreach to healthcare professionals who have provided consent and stay compliant with data privacy regulations.").
5. Save your changes.

## Set Product Signature Requirements

Set the signature requirement level for the products that you want to capture signatures for.

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Products**.
2. Select **Product Hierarchy**.
3. Select the product that you want to capture signatures for, and then select **Edit**.
4. Set the Signature Requirement Level to **Optional** or **Mandatory**.
    
    If you don't see the Signature Requirement Level field, [add it to the page layout](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&language=en_US) for Life Science Marketable Product.
5. Save your changes.

## Add Signature Disclaimers

Create compliance statement definitions so that HCPs can review required legal disclaimers on the signature page before signing during remote sessions.

1. From the App Launcher, find and select **Compliance Statement Definitions**.
2. Select **New**.
3. Complete these fields.
    
     
    | Field | Value |
    | --- | --- |
    | **Module Type** | Remote Engagement |
    | **Statement Type** | Disclaimer |
    | **Statement Text** | Enter the legal text that appears on the signature page. |
    | **Display Order** | Enter the sequence for multiple disclaimers. For example, 1 so that this disclaimer appears first. |
4. Save your changes.
5. [Share the compliance statement definition records](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_create.htm&language=en_US) with the territories of the reps who need the disclaimers during remote sessions.
    
    Reps only see the disclaimers that are shared with their territory. If you skip this step, disclaimers don't appear on the signature page during remote sessions.

## Assign Products to Territories

Make sure that products are assigned to the appropriate territories for your sales reps so that they can capture signatures for those products.

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Products**.
2. Select **Product Alignment**.
3. Verify the territory alignments for your products.

## Set Up Confirmation Emails

Send personalized follow-ups after capturing HCP signatures.

[Set up confirmation emails](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_send_confirmation_email.htm&release=264.0.0&type=5 "Send a personalized follow-up email to a healthcare professional (HCP) after you capture their consent or signature.") to send personalized follow-ups after capturing HCP signatures.
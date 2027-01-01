---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4d55848b1124159cb97a267dd6440e1d856608a24f2499aa642d12444d04cab
title: How secure is Salesforce for Outlook (Retiring)?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/faq_sfo_what_security_does_sfo_use_usernames_and_passwords.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.faq_sfo_what_security_does_sfo_use_usernames_and_passwords.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aed7e1db6b2136680d36468dd23bf833cdd29d4fa8e6bc6e7a72d04dc656cc00
description: Salesforce for Outlook, a .NET application you install on your machine, securely connects to Salesforce.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# How secure is Salesforce for Outlook (Retiring)?

Salesforce for Outlook, a .NET application you install on your machine, securely connects to Salesforce.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

Specifically,

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:28.499999999999996%">
        <col style="width:71.5%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146985e51">For</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d146985e54">Salesforce for Outlook uses</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="For" class="slds-cell-wrap" style="vertical-align:top;" headers="d146985e51 ">Usernames and passwords</td>

          <td data-label="Salesforce for Outlook uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d146985e54 ">
            <p>OAuth 2.0 to authenticate with Salesforce.</p>
            <p style="margin-bottom:0;">We store usernames and encrypted OAuth
              refresh tokens locally. We never store passwords.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="For" class="slds-cell-wrap" style="vertical-align:top;" headers="d146985e51 ">Connections to Salesforce</td>

          <td data-label="Salesforce for Outlook uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d146985e54 ">SSL 128-bit encryption through an HTTPS connection.</td>

        </tr>
      </tbody>
    </table>
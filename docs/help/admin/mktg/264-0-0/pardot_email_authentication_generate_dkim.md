---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15d4badce9b02e1561ef48b8598e944215b31239bed1cac08eb9e452cc2fde68
title: Implement DKIM Authentication for Account Engagement Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_email_authentication_generate_dkim.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_email_authentication_generate_dkim.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdadbfe3ed992c427995bfb408d804cdd2097e45bdca4c6583e9b0b18a77aa76
description: To improve your email deliverability, set up DomainKeys Identified Mail (DKIM) as an additional form of email authentication. Work with your IT team to implement DKIM for each domain that you want to send emails from in Account Engagement.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Implement DKIM Authentication for Account Engagement Email

To improve your email deliverability, set up DomainKeys Identified Mail (DKIM) as an additional form of email authentication. Work with your IT team to implement DKIM for each domain that you want to send emails from in Account Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16672e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16672e62 ">To manage sending domains:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16672e62 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Domain Management page.
    - In Account Engagement, select **Admin** and then select **Domain Management**.
    - In the Lightning app, select **Account Engagement Settings** and then **Domain Management**.
2. In the Email Sending Domains section, find the domain that you want to set up DKIM for, and click **Expected DNS Entries**.
3. Copy the DomainKey value.
4. Work with your IT team to add the DomainKey value to your DNS configuration as a TXT record. After the DomainKey has been added to the DNS records, allow up to 24 hours for the DKIM signing to take effect.

After you correctly add your TXT record, your domain shows as verified. If you have errors, Account Engagement provides a link with details on the Domain Management page.
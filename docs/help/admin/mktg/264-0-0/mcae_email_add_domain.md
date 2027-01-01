---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 611fa3314aa1c6b65414a3920a60ef897b06555a4bb467af7c47e836eab7b4b4
title: Add and Verify a Domain for Email Sending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_email_add_domain.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_email_add_domain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c28ca9a9fbc82bcd137b7ed4ddcc00658fe04f5eba89c3e2f7d17854b64f5b3
description: To send emails in Account Engagement, you must add at least one verified sending domain. A domain is verified by a validation key that you add to your DNS records.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add and Verify a Domain for Email Sending

To send emails in Account Engagement, you must add at least one verified sending domain. A domain is verified by a validation key that you add to your DNS records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69365e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69365e59 ">To manage sending domains:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69365e59 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Looking for a quick overview? Check out this demo video: [![play button icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/resources-global/_corporate/images/play_btn.png)Configure Email Sending Domain Authorization](https://salesforce.vidyard.com/watch/kwQ2UjbXxB9j9NQrHXhvCJ)

1. Open the Domain Management page.
    - In Account Engagement, select **Admin** and then select **Domain Management**.
    - In the Lightning app, select **Account Engagement Settings** and then **Domain Management**.
2. Click **Add New Domain**.
3. Enter the domain that you want to send emails from, and click **Create domain**.
4. In the Actions column, click **Expected DNS Entries** and copy the validation key.
5. Work with your IT team to add the validation key to your DNS configuration as a TXT record for the specific domain or subdomain that you want to verify.
6. After you update your DNS configuration, return to the Domain Management page in Account Engagement.
7. In the Actions column, click **Check DNS Entries** to verify your domain.

Repeat these steps for each domain that you want to send from in Account Engagement.
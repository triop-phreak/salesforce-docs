---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1c8ee684b37c8f07aea948c786713058630fe4dccad897210ed71032aea6923
title: Update Email Filters for System-Generated Email from Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_email_notification_domains.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_email_notification_domains.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6277d9c9ce2f869abe0fcde4a8837f03b0b63e3dfb2cfcaf5e953e00bb5a0d4f
description: To help protect your users from domain spoofing and phishing attempts that impersonate legitimate Salesforce notifications, Salesforce sends system-generated email from a dedicated email domain. System-generated email includes password resets, welcome emails, and other notifications from the Salesforce Platform. If you filter inbound email, update your filters to make sure that your users receive these important messages.
products:
  - Security
release: "264"
---
# Update Email Filters for System-Generated Email from Salesforce

To help protect your users from domain spoofing and phishing attempts that impersonate legitimate Salesforce notifications, Salesforce sends system-generated email from a dedicated email domain. System-generated email includes password resets, welcome emails, and other notifications from the Salesforce Platform. If you filter inbound email, update your filters to make sure that your users receive these important messages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note If you're unsure whether you filter inbound email by domain, work with your IT, network, or email administration team. Ask whether you use email filters, allowlists, and security gateways to restrict email by domain. If you don't filter inbound email, no action is required.

## Email Domains to Allow

If you filter inbound email, update your filters to allow system-generated email from Salesforce. To determine whether to allow inbound email from `*.notifications.force.com` or `OrgId.notifications.force.com`, review the two options and their benefits.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Salesforce sends system-generated email with the notifications.force.com domain in all sandboxes starting January 21, 2027, and in new non-sandbox orgs created on February 20, 2027, or later. For existing non-sandbox orgs, Salesforce starts to use the notifications.force.com domain to send system-generated email on a staggered basis from March 22, 2027 to April 21, 2027.

If you filter inbound email, only one of these two options is required to receive system-generated email from Salesforce.

- Allow the wildcard \*.notifications.force.com domain.
    
    For system-generated email, the visible From header uses the notifications.force.com domain.
    
    Adding the wildcard \*.notifications.force.com domain to your email filters covers all your Salesforce orgs and doesn't require updates when you create an org.
- Allow your org-specific email domains for system-generated email. Get the 18-character org ID for each of your Salesforce orgs, and then add this domain to your filters for each org: `OrgId.notifications.force.com`.
    
    For system-generated email, the Envelope-From address uses `OrgId.notifications.force.com`, where OrgId is your org's 18-character ID. The Envelope-From address is hidden from the regular inbox view and tells mail servers where to send bounce-back error messages.
    
    When you filter inbound email based on your org-specific email domains, you help make sure that system-generated email from Salesforce comes only from your orgs. However, an update is required each time that you create a sandbox, scratch org, or other Salesforce org.

Depending on your configuration, Salesforce can use other email addresses, such as an email configured in Experience Cloud, to send some system-generated email. As you configure those features, work with your IT, network, or email administration team to update the email filters as required.

## Get Your 18-Character Org ID

Your org-specific email domains for system-generated email include the 18-character org ID. The Company Information page in Setup only shows your 15-character org ID. If you filter inbound email by org-specific domains, use Developer Console and a simple query to get the 18-character org ID for each of your orgs.

1. Log in to the org.
2. Click the gear icon (![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/setup_gear.png)) in the top-right corner.
3. Select **Developer Console**.
4. Go to the Query Editor tab at the bottom and paste this query, which returns the ID and name of your org.
    
    ```
    SELECT Id, Name FROM Organization
    ```
5. To run the query, click **Execute**.

Your 18-character org ID appears in the Query Results.

![Query Editor results in Developer Console with the 18-character org ID shown in the Id column](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/email/get_org_id_18.png)

#### See Also

- [IP and Domain Access](https://help.salesforce.com/s/articleView?id=xcloud.security_access_ip_domains.htm&release=264.0.0&type=5 "Add the required domains to your network allowlist, and configure IP allowlists in Salesforce.")
- [Allow the Required Domains](https://help.salesforce.com/s/articleView?id=xcloud.setup_domains.htm&release=264.0.0&type=5 "To enable your users to access Salesforce, you must add the standard Salesforce domains to your list of allowed domains.")
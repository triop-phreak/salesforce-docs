---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cee1d19ed19f283342ebf47f1e53e58da4baf03d3bef2d9ccddeb3eb54882c2
title: Get Started with Email and Email Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_email_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_email_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e4faaa82056fd5f8ef27d72cf3cb88062729d93a31e2ac19addb16324c369fc
description: Configure email sending methods, set up shared email addresses, and protect your org with email verification and authentication controls.
products:
  - Security
release: "264"
---
# Get Started with Email and Email Security

Configure email sending methods, set up shared email addresses, and protect your org with email verification and authentication controls.

## Manage Your Personal Email Settings

Users manage their email address and email preferences in My Settings.

Go to **Personal Information** to update your email address in Salesforce. See [Edit Your Email Settings](https://help.salesforce.com/s/articleView?id=xcloud.user_email.htm&type=5&language=en_US).

Go to **My Email Settings** to specify your preferred address and name for email sent from Salesforce, add a professional signature, and select your email composer. See [Edit Your Email Settings](https://help.salesforce.com/s/articleView?id=xcloud.user_email.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Updates to your email addresses can be restricted based on your company’s Salesforce configuration. If you can’t edit your email address or return email address, contact your Salesforce admin for help.

## Configure Email Sending and Security

Salesforce provides multiple ways to send email, each with its own requirements. Salesforce admins can select an email sending method, verify email-sending domains and addresses, configure security controls, and track email delivery.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/learning_maps/lm_start_2.png" alt="Start icon"></span>
              </p>
              <p><strong>Select and Connect an Email Sending Method</strong></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=sales.emailadmin_send_email_from_salesforce_options.htm&amp;type=5&amp;language=en_US" target="_blank">Which Option for Sending Email from Salesforce Is
                  Best for Your Organization?</a></p>
              <p>Send email through Salesforce: <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&amp;release=264.0.0&amp;type=5" title="To protect your org and brand, Salesforce requires domain-level and user-level email verification. To send email from Salesforce with your email domain, verify ownership of your email-sending domains.">requirements</a> and <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_considerations.htm&amp;release=264.0.0&amp;type=5" title="Review the recommended method for verifying your email-sending domains and considerations if you use a single email-sending domain in multiple orgs. Allowlist a Salesforce-owned email domain, and understand why email address verification is important to your security.">considerations</a>. </p>
              <p><a href="https://help.salesforce.com/s/articleView?id=sales.emailadmin_email_relay_overview.htm&amp;type=5&amp;language=en_US" target="_blank">Send Email Through Email Relay</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=sales.emailadmin_sendthroughexternal_overview.htm&amp;type=5&amp;language=en_US" target="_blank">Send Through Gmail or Office 365</a></p>
              <ul>
                <li><em>Trailhead</em>: <a href="https://trailhead.salesforce.com/content/learn/modules/gmail_integration?trailmix_creator_id=vo2j4ff5zk3ulvnva3&amp;trailmix_slug=email-integration" target="_blank">Salesforce, Gmail, and Google Calendar
                    Integration</a></li>

                <li><em>Trailhead</em>: <a href="https://trailhead.salesforce.com/content/learn/modules/outlook_integration?trailmix_creator_id=vo2j4ff5zk3ulvnva3&amp;trailmix_slug=email-integration" target="_blank">Salesforce and Outlook Integration</a></li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/learning_maps/lm_integrate_1.png" alt="Prerequisites icon"></span>
              </p>
              <p><strong>Identify and Verify Email-Sending Domains</strong></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_email_domains_identify.htm&amp;release=264.0.0&amp;type=5" title="Use the User Email Domains page in Setup and email logs to identify the email domains used to send email from Salesforce. List the email domains used in your active users' email addresses and return email addresses on the User Email Domains page in Setup. Then check your email logs for domains used to send system-generated email.">Identify Your Email-Sending Domains</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_domain_auth.htm&amp;release=264.0.0&amp;type=5" title="To send email from Salesforce on domains that you own, verification is required for each of your email-sending domains. Determine the best method to verify your email domains: DomainKeys Identified Mail (DKIM), authorized email domains, or both options.">Determine How to Verify Your Email-Sending Domains</a></p>
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_create_secure_dkim.htm&amp;release=264.0.0&amp;type=5" title="DomainKeys Identified Mail (DKIM) is a security standard that attaches a digital signature to your emails to prove that they came from you. With this signature, the receiving server can verify that the message content wasn’t altered or faked during transit. DKIM builds trust with email providers, so your messages are more likely to land in the inbox instead of the spam folder. An active DKIM key verifies your domain ownership so that Salesforce can send email for your users.">Create a DKIM Key</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&amp;release=264.0.0&amp;type=5" title="Add and verify an authorized email domain, then configure address verification requirements or prepare the domain for copying to sandboxes. For example, if your users’ email addresses are in the format name@example.com, set up an authorized email domain for example.com.">Set Up an Authorized Email Domain</a> and <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_copy.htm&amp;release=264.0.0&amp;type=5" title="Import verified authorized email domains from production to a sandbox without repeating DNS verification. In production, specify the authorized email domains to copy to a sandbox. Then, in a sandbox, import the available domains with one click. Only domains with &quot;Allow copy to sandbox&quot; enabled that aren't already present in the sandbox are imported, and each imported domain is an independent copy.">Copy Authorized Email Domains into a Sandbox</a></li>

              </ul>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&amp;release=264.0.0&amp;type=5" title="Enable Salesforce to send email for users with email domains that you can't verify, such as site users, consultants, and users with public email addresses like yahoo.com or icloud.com. With these options, the user's display name and reply-to address remain unchanged, but the From address uses an organization-wide email address or site-specific sender address of your choice.">Send Email for Users with Unverified Domains</a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/learning_maps/lm_integrate_2.png" alt="Prerequisites icon"></span></p>
              <p><strong>Configure Email Security
                  Mechanisms</strong></p>
              <p><em>Video</em>: <a href="https://play.vidyard.com/1bLVtrW33iLmVMaWQyzBtc" target="_blank">Email Trust and Antispoofing:
                  DKIM, SPF, and DMARC</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_set_up_tls.htm&amp;release=264.0.0&amp;type=5" title="Transaction Layer Security (TLS) encrypts the contents of an email transaction during transmission. The sender and receiver can also use it to verify each other's identity. You can choose a TLS setting when sending email through Salesforce or through an email relay.">Set Up Transaction Layer Security (TLS)</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_spf_overview.htm&amp;release=264.0.0&amp;type=5" title="The Sender Policy Framework (SPF) email authentication method aims to reduce spam and fraud by making it harder for email senders to hide their identity. SPF detects email spoofing by providing a process to verify who is permitted to send emails on your behalf. SPF improves message deliverability, protects the credibility and reputation of your domains, and enhances user trust and confidence. Salesforce uses SPF and recommends that you do, too.">Sender Policy Framework (SPF)</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_setup_dkim_key.htm&amp;release=264.0.0&amp;type=5" title="Use the DKIM key feature so Salesforce can sign outbound email sent on your company’s behalf. These signatures give recipients confidence that the email was handled in a way that’s consistent with your company. An active DKIM key also verifies your domain ownership so that Salesforce can send email for your users.">DomainKeys Identified Mail (DKIM) Keys</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_dmarc.htm&amp;release=264.0.0&amp;type=5" title="Domain-based Message Authentication, Reporting, and Conformance (DMARC) is an email authentication, policy, and reporting protocol. It’s built on top of Sender Policy Framework (SPF) and DomainKeys Identified Mail (DKIM) protocols. If neither of those authentication methods passes, the DMARC policy determines what to do with the message. Salesforce supports and recommends DMARC. It’s up to you to determine whether you implement it for your domain.">Domain-based Message Authentication, Reporting, and Conformance (DMARC)</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=platform.users_email_domain_restrict.htm&amp;type=5&amp;language=en_US" target="_blank">Restrict User Email
                  Domains</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/learning_maps/lm_develop_2.png" alt="Prerequisites icon"></span>
              </p>
              <p><strong>Manage Email Address Verification</strong></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_manage.htm&amp;release=264.0.0&amp;type=5" title="Users can’t send outgoing email from Salesforce until their Salesforce email address and return email address are verified. This requirement improves security in Salesforce and reduces the risk of email spoofing and spam. Identify users with unverified email addresses or return email addresses. Then learn how to initiate the verification process.">Manage User Email Address Verification</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_async_email_verification.htm&amp;release=264.0.0&amp;type=5" title="Send email messages to internal and external users to ensure they’re registered with a valid email address that they own. Async email messages contain a verification link (URL). Users simply click the link to verify their email address. After verifying their email address, external users can log in with one-time password (OTP) via email (passwordless login).">Verify Email Addresses with Async Email</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_user_bypass.htm&amp;release=264.0.0&amp;type=5" title="If a trusted integration or admin manages your users' email addresses, configure requirements for email address verification. Use authorized email domains to set requirements for each domain. Those requirements apply to user email addresses, user return email addresses, and organization-wide email addresses. Or use your active DomainKeys Identified Mail (DKIM) keys to verify addresses for new users only.">Use a Verified Domain for User-Level Email Verification</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=experience.networks_customize_email.htm&amp;type=5&amp;language=en_US" target="_blank">Customize Email Sent from Experience Cloud
                  Sites</a> for Email Verification</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/learning_maps/lm_audience_2.png" alt="Team icon"></span>
              </p>
              <p><strong>Set Up Shared Email Addresses and Mass Email Mechanisms</strong></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&amp;type=5&amp;language=en_US" target="_blank">Organization-Wide Email Addresses</a> and
                <a href="https://help.salesforce.com/s/articleView?id=sales.emailadmin_disclaimer.htm&amp;type=5&amp;language=en_US" target="_blank">Footers</a>
              </p>
              <p>Configure <a href="https://help.salesforce.com/s/articleView?id=sales.email_mass_list_parent.htm&amp;type=5&amp;language=en_US" target="_blank">List Email and Mass Email</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=service.setting_up_email-to-case.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Email-to-Case</a></p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/learning_maps/lm_build_1.png" alt="Publish icon"></span>
              </p>
              <p><strong>Configure Additional Email Options</strong></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=sales.emailadmin_bounce_enable.htm&amp;type=5&amp;language=en_US" target="_blank">Enable Email Bounce
                  Handling</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=sales.emailadmin_tracking.htm&amp;type=5&amp;language=en_US" target="_blank">Email Open Tracking and Email
                  Opt Out</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=sales.emailadmin_eai.htm&amp;type=5&amp;language=en_US" target="_blank">Email Address
                  Internationalization (EAI)</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=experience.networks_customize_email.htm&amp;type=5&amp;language=en_US" target="_blank">Customize Email Sent from
                  Experience Cloud Sites</a></p>
              <p style="margin-bottom:0;"><em>Video</em>: <a href="https://salesforce.vidyard.com/watch/BFrnaRmbjQqdPQA2iyFdKX" target="_blank">How to Mass Update Email
                  Addresses and Usernames</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/resources-global/_corporate/images/learning_maps/lm_data_end_2.png" alt="Report icon"></span></p>
              <p><strong>Improve Deliverability and Track Email
                  Activity</strong></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=sales.emailadmin_send_from_salesforce_improve_deliverability.htm&amp;type=5&amp;language=en_US" target="_blank">Improve Deliverability of
                  Emails Sent from Salesforce</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=sales.emailadmin_reports.htm&amp;type=5&amp;language=en_US" target="_blank">Email
                  Reports</a></p>
              <p>Troubleshooting tools</p>
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=sales.emailadmin_monitor_emails_sent_from_salesforce.htm&amp;type=5&amp;language=en_US" target="_blank">Email Logs</a> for
                  email sent from Salesforce</li>

                <li><a href="https://help.salesforce.com/s/articleView?id=sales.inbound_email_snapshots.htm&amp;type=5&amp;language=en_US" target="_blank">Inbound Email
                    Snapshots</a></li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Email Security](https://help.salesforce.com/s/articleView?id=xcloud.security_email.htm&release=264.0.0&type=5 "To enable Salesforce to send email, verify your email domains. And protect outbound communications with email security standards including Transport Layer Security (TLS), Sender Policy Framework (SPF), DomainKeys Identified Mail (DKIM), and Domain-based Message Authentication (DMARC). And help your users complete the required verification of their email address and return email address in Salesforce.")
- [My Settings: Update Your Personal Settings](https://help.salesforce.com/s/articleView?id=xcloud.usersetup_my_settings.htm&type=5&language=en_US)
- [Manage the Admin Details of Email](https://help.salesforce.com/s/articleView?id=sales.email_management_landing_page.htm&type=5&language=en_US)
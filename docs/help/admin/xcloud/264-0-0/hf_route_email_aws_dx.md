---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 110c71d94958fc41340f092a8535489d442382230012326cc05a944330af4470
title: Route Email Through AWS Direct Connect (DX) for Hyperforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_route_email_aws_dx.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_route_email_aws_dx.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36e56c11227a4a7b8ca43733a477f3a5fb9809ccaec100e95c016d06718f09a4
description: Route Hyperforce email traffic through your AWS Direct Connect (DX) circuit by configuring an email relay and an email domain filter.
products:
  - Cross Cloud
release: "264"
---
# Route Email Through AWS Direct Connect (DX) for Hyperforce

Route Hyperforce email traffic through your AWS Direct Connect (DX) circuit by configuring an email relay and an email domain filter.

If you need to route Hyperforce email traffic through your AWS DX circuit, read on. This is for Sales, Service, and Industries Cloud customers.

Before you begin, you'll need to know:

- The email domain(s) that need traffic routed through AWS DX
- The region of your Salesforce orgs that are using AWS DX

Email typically uses around 60 IP addresses. To avoid adding so many IPs to your router policies for DX, you can configure an email relay to your domain, which limits your email to a smaller set of IPs. This setting doesn’t impact email deliverability, even if you don’t have a dedicated email relay server. Make sure to test the relay configuration in a sandbox—incorrectly configured relays can cause email loss. You may also want to regenerate your inbound email service addresses.

**Why it matters for Salesforce Hyperforce:**

Salesforce Hyperforce is the next-generation Salesforce infrastructure built natively on public cloud providers, including AWS. When your org is on Hyperforce (hosted on AWS), all traffic — including outbound email from Salesforce — by default routes through the public internet to reach your mail servers.

- With AWS DX configured:
    - Outbound emails from Salesforce (for example, password resets, workflow emails, case notifications) travel over your private AWS DX circuit to your corporate mail infrastructure
    - This keeps sensitive email traffic off the public internet
    - Your organization's email security policies (DLP, content inspection, archiving) can be applied consistently since all email passes through your controlled relay

## Configure an Email Relay and Email Domain Filter

These steps are described in detail in [Set Up Email Relay](https://help.salesforce.com/s/articleView?id=sales.email_relay.htm&type=5&language=en_US) and [Set Up an Email Domain Filter](https://help.salesforce.com/s/articleView?id=sales.emailadmin_email_domain_filter.htm&type=5&language=en_US). You can follow these abbreviated instructions to configure an email relay and domain filter for each of your email domains. Read the articles for more complete information.

This example uses `yourdomain.com` as the host.

## Configure the Email Relay

1. From Setup, in the Quick Find box, enter Email Relays, and select **Email Relays**.
2. Select **Create Email Relay**.
3. For Host, enter the hostname, `yourdomain.com`. Accept the other defaults or customize the values according to [Set Up Email Relay](https://help.salesforce.com/s/articleView?id=sales.email_relay.htm&type=5&language=en_US), then save.

![An image of the Configure Email Relay dialog, with yourdomain.com in the Host edit field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-hyperforce-264-0-0-production-enus/d8facb9f-0261-4c17-a617-c652c638029d/hyperforce/images/hf_route_email_relay.png)

## Configure the Domain Filter

1. From Setup, in the Quick Find box, enter Email Domain Filters, and then select **Email Domain Filters**.
2. Select **Create Email Domain Filter**.
3. Configure these settings with these values:
    - **Sender Domain**: \*
    - **Recipient Domain**: `yourdomain.com`
    - **Email Relay**: Select the Email Relay created in the previous step.
    - **Active**: Check the box.
4. Save the page.

![An image of the Configure Email Domain Filter dialog, with yourdomain.com in the Recipient Domain field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-hyperforce-264-0-0-production-enus/d8facb9f-0261-4c17-a617-c652c638029d/hyperforce/images/hf_route_email_domain_filter.png)

If you have multiple email domains, repeat these steps to route each domain to its own relay.

If you prefer to route multiple domains to the same relay, enter the domains in **Recipient Domain** of the email filter, separated by commas. In this example, `yourdomain.com`, `yourdomain.au`, and `yourdomain.eu` all route to the same relay.

![An image of the Configure Email Domain Filter dialog, with yourdomain.com, yourdomain.au, and yourdomain.eu in the Recipient Domains dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-hyperforce-264-0-0-production-enus/d8facb9f-0261-4c17-a617-c652c638029d/hyperforce/images/hf_route_email_domain_filter_multiple.png)

## Get IP Addresses for Your Email Relay

After you configure the email relay and domain filter, you must add Hyperforce email IP addresses to your router’s allowlist. The article [Email IPs and Authentication for Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_email_ips_authentication.htm&release=264.0.0&type=5 "Prefer TLS, SPF, DKIM, and DMARC over an email IP allowlist. Salesforce sends mail from a growing set of addresses; blocking any of them can stop delivery to your users.") contains a table of IPs used for email relay MTAs for Hyperforce instances, organized by country. Allow all of the IPs specified for your country. If you’re not sure of your country, read [Where Is My Salesforce Instance Located?](https://help.salesforce.com/s/articleView?id=xcloud.hf_where_is_my_instance.htm&release=264.0.0&type=5 "Learn how Salesforce hosts orgs on first-party and Hyperforce infrastructure, and find the countries, public cloud providers, and regions where Hyperforce instances are located.") The first 3 letters of your instance name are your country.

## Test Your Email Relay Configuration

Before enabling your email relay configuration in production, test it in a sandbox organization to make sure the configuration is valid and mail flows smoothly. After you've validated the sandbox configuration, you can turn on the same configuration in production.

Here are some scenarios you can use to test your email setup.

- Outbound System Emails from Salesforce
    - Make sure you can receive emails that Salesforce sends to your users. For example:
        - Create a new user in one of the configured relay domains and check if you get a welcome email
        - Reset a user's password in one of the configured relay domains and check if you get a password reset email
- Outbound User Emails
    - Send an email to a user in one of the configured relay domains and make sure they can receive it.
- Inbound Emails
    - Create an inbound email service, like email2apex or email2case.
    - Send an inbound email to the service you created and make sure it routes to the Salesforce network correctly.

As you test each scenario, confirm the expected results by checking the email logs. You can read more about email logs in [Use Email Logs to Monitor Emails Sent from Salesforce](https://help.salesforce.com/s/articleView?id=sales.emailadmin_monitor_emails_sent_from_salesforce.htm&type=5&language=en_US).

- Outbound Verifications
    - Check that the recipient received the email and that it was routed correctly.
    - Make sure the relay address is filled out and matches your expectations.
    - Confirm that the email domain of the recipient matches the relay rules you set up.
    - Verify that the email was delivered by checking for a log line with `Mail_Event=D`.
    - Check that the remote host is the IP of the relay that you configured in the relay rules.
- Inbound Verifications
    - Make sure the inbound email was received, routed, and processed by Salesforce correctly.
    - Check that there's at least one `Mail_Event=R` and one `Mail_Event=D` log line for the message that you sent to the email services address. There can be more than one log line for a single inbound email, if the system forwarded the email through several internal steps.

## Regenerate Inbound Email Service Addresses

If you generated inbound email service addresses while your org was in our first-party data centers, your inbound mail continues to route through the first-party data center even after your org migrates to Hyperforce. To route inbound emails exclusively through Hyperforce, regenerate your service addresses after the migration.

See the knowledge article [Recreate error free inbound routing addresses](https://help.salesforce.com/s/articleView?id=000393407&type=1&language=en_US) for detailed instructions on regenerating your inbound email service addresses.

## Additional Resources

[Hyperforce IP Ranges to Allow](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_ranges_to_allow.htm&release=264.0.0&type=5 "Download the published Hyperforce IP ranges, allow the full set for your provider, and watch for updates. Salesforce publishes new ranges at least 30 days before they carry traffic.")

[Set Up AWS Direct Connect (DX) for Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_aws_direct_connect.htm&release=264.0.0&type=5 "Set up AWS Direct Connect (DX) to create a private network connection between your corporate network and Hyperforce on AWS.")

[Email IPs and Authentication for Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_email_ips_authentication.htm&release=264.0.0&type=5 "Prefer TLS, SPF, DKIM, and DMARC over an email IP allowlist. Salesforce sends mail from a growing set of addresses; blocking any of them can stop delivery to your users.")

[Set Up Email Relay](https://help.salesforce.com/s/articleView?id=sales.email_relay.htm&type=5&language=en_US)

[Set Up an Email Domain Filter](https://help.salesforce.com/s/articleView?id=sales.emailadmin_email_domain_filter.htm&type=5&language=en_US)

[Use Email Logs to Monitor Emails Sent from Salesforce](https://help.salesforce.com/s/articleView?id=sales.emailadmin_monitor_emails_sent_from_salesforce.htm&type=5&language=en_US)

[Recreate error free inbound routing addresses](https://help.salesforce.com/s/articleView?id=000393407&type=1&language=en_US)
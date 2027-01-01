---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa980486cbf841249bb45700e3fd02e0178f36c2e67a10734475a7a22a437485
title: Set up Marketing Cloud Engagement to Send Vaccine Eligibility Updates to Recipients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/vaccine_packages_send_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.vaccine_packages_send_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85c1151fd77b1799c1b91de07b94287e48c46ae77cdbdecbfc53ca9c9a921d75
description: Send emails and text messages (SMS) to recipients using Marketing Cloud Engagement. If you’re using a different product to send updates, consult the documentation and support for that product.
products:
  - Salesforce Platform
release: "264"
---
# Set up Marketing Cloud Engagement to Send Vaccine Eligibility Updates to Recipients

Send emails and text messages (SMS) to recipients using Marketing Cloud Engagement. If you’re using a different product to send updates, consult the documentation and support for that product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions.</td></tr></tbody></table>

Keep these things in mind when writing vaccine eligibility updates for recipients.

- Avoid making guaranteed eligibility claims. We recommend citing national or local public health authority guidance as the source of truth when sharing eligibility information.
- Don’t include recipients’ personal information in the body of your emails and text messages. For example, instead of saying, “You’re 62, so you’re eligible to receive a vaccine,” try, “According to your local public health guidelines, all residents over 55 years old are eligible to receive a vaccine.”
- When conducting recipient outreach, provide multiple modes of contact in your call to action. For example, include both a link to the website as well as the phone number, so that recipients with feature phones (non-smartphones) or without regular access to the internet can access necessary information.
- When sending appointment-confirmation messages, specify the types of accepted identification that a registrant can bring.
- Verify recipients’ email addresses and phone numbers before sending targeted messages. We recommend sending all recipients a randomly generated, one-time-use code or using [Multi-Factor Authentication](https://help.salesforce.com/articleView?id=xcloud.security_overview_2fa.htm&type=5&language=en_US).
- Follow our tips for [Integrating Ethics into Vaccine Management](https://www.salesforce.com/blog/ethical-vaccine-management-technology/).

And keep these things in mind when sending vaccine eligibility updates to recipient groups.

- Use relevant field values to determine target recipients. Don’t use fields with personal information such as name, email, or phone number. This helps to keep recipients’ information private, and prevents accidental sharing of information with others who have the same name or share a phone number.
- Make vaccine eligibility and prioritization decisions in accordance with local public health guidance, and follow a rules-based approach. Don’t use AI to make decisions, or to predict or infer personal characteristics that might impact a person’s eligibility or priority for a vaccine.
- To ensure that your emails get to recipients, follow [email deliverability best practices](https://help.salesforce.com/articleView?id=000316711&language=en_US).

- **[Set up Marketing Cloud Engagement to Send Emails to Vaccine Eligibility Recipients](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_send_email_mc.htm&release=264.0.0&type=5)**  
    Prepare and send emails to recipients using Content Builder and Journey Builder in Marketing Cloud Engagement.
- **[Set up Marketing Cloud Engagement to Send Text Messages to Vaccine Eligibility Recipients](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_send_sms_mc.htm&release=264.0.0&type=5)**  
    Prepare and send text messages to Vaccine Eligibility recipients using Mobile Studio in Marketing Cloud Engagement.
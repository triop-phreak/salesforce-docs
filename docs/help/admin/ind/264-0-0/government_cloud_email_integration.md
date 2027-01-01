---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de8f86e787bbc05b76bd7fd858393aeaa2a98ffbc20c02ef289646f292bea109
title: Email Integration in Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_email_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_email_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaa8b8608c920427a0d952b962ec352345b2240f8e9dce68f7f7c41b76682d6b
description: Maximize productivity while meeting email security and compliance requirements with Salesforce Government Cloud. Understand email behavior, including domain limitations, and configuration impact, essential to maintain secure, reliable communication. Follow this guidance to help avoid email deliverability issues in Federal Risk and Authorization Management Program (FedRAMP) and Department of Defense (DoD)-authorized instances.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Email Integration in Government Cloud

Maximize productivity while meeting email security and compliance requirements with Salesforce Government Cloud. Understand email behavior, including domain limitations, and configuration impact, essential to maintain secure, reliable communication. Follow this guidance to help avoid email deliverability issues in Federal Risk and Authorization Management Program (FedRAMP) and Department of Defense (DoD)-authorized instances.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Email is an important tool available in Salesforce for government agencies. To meet security and compliance standards, configure Salesforce to balance security—including integration with approved email systems—and deliverability. Proper configuration enhances agency communication, automation, and case management while maintaining regulatory compliance.

## Considerations for Email Domains in Government Cloud

Government Cloud environments are isolated from Salesforce infrastructure available to the general public. These environments are modified to meet many compliance and security requirements, which can result in differences in features or user experience. Many enterprise customers simultaneously want to connect to FedRAMP or DoD-authorized third-party email-based systems, which can also change the experience.

## Limitations for Government Cloud Plus

Architecturally, email services in Government Cloud Plus mirror the Salesforce infrastructure available to the general public. The only difference is that Salesforce has dedicated email servers for Government Cloud. By default, Government Cloud customers send emails from `@*.salesforce.com`. The integration of Microsoft 365 with Government Community Cloud (GCC)-High and Government Cloud Plus can require additional configuration from Microsoft to enable traffic routing. Contact Microsoft to allow expected functionality.

## Limitations for Government Cloud Plus - Defense

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note Never send encrypted emails to Salesforce.

The Government Cloud Plus - Defense environment is isolated from both the Salesforce version that's available to the general public and Government Cloud Plus infrastructure. All network traffic—including email/SMTP—routes to the DoD's Non-classified Internet Protocol Router Network (NIPR). By default, all system-generated emails are sent from the `@*.salesforce.mil` domain and route through the Defense Information Systems Agency's (DISA) Enterprise Email Security Gateway (EEMSG). If you experience email deliverability issues due to the use of EEMSG as a relay, Domain-based Message Authentication, Reporting, and Conformance (DMARC), DomainKeys Identified Mail (DKIM), and Sender Policy Framework (SPF) enhancements can help.

Salesforce customers in the military healthcare sector can request email routing to the Defense Health Agency's email relay instead. To make that request, [contact Salesforce Customer Support](https://help.salesforce.com/s/articleView?id=005167035.htm&type=5&language=en_US).

## Email Functionality Limitations for Government Cloud Plus - Defense

- Salesforce email infrastructure doesn't support the Secure/Multipurpose Internet Mail Extensions (S/MIME) protocol.
- Government Cloud Plus - Defense supports Email-to-Case but not Email-to-Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note Defense customers with a `.com` My Domain may encounter technical challenges when they try to set up Email-to-Case or email forwarding to Salesforce. The DoD can block forwarding of emails with `.mil` addresses to top-level domains that use a suffix other than `.mil`.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_example.png)

Example If a customer's email address, `myuser@example.mil` is forwarded to the service address `mycompany@example.subdomain.salesforce.com`, DoD email policies can block the process because it forwards from a `.mil` address to a `.com` address.

#### See Also

- [Set Up Email-to-Case](https://help.salesforce.com/s/articleView?id=service.setting_up_email-to-case.htm&type=5&language=en_US)
- [Set Up Email Relay](https://help.salesforce.com/s/articleView?id=sales.email_relay.htm&type=5&language=en_US)
- [Considerations for Setting Up Email Relay](https://help.salesforce.com/s/articleView?id=sales.emailadmin_email_relay_considerations.htm&type=5&language=en_US)
- [Government Cloud Email to Salesforce Services Considerations](https://help.salesforce.com/s/articleView?id=004980248&type=1&language=en_US)
- [Enable Email Security Compliance](https://help.salesforce.com/s/articleView?id=sales.emailadmin_enable_email_security_compliance.htm&type=5&language=en_US)
- [Sender Policy Framework and Salesforce SPF Records](https://help.salesforce.com/s/articleView?id=000382664&type=1&language=en_US)
- [DomainKeys Identified Mail (DKIM) Keys](https://help.salesforce.com/s/articleView?id=sales.emailadmin_setup_dkim_key.htm&type=5&language=en_US)
- [Best Practices to setup DKIM](https://help.salesforce.com/s/articleView?id=000381186&type=1&language=en_US)
- [SPF and DKIM Alignment Fails](https://help.salesforce.com/s/articleView?id=000381292&type=1&language=en_US)
- [Outlook and Gmail Integration and Inbox Email Productivity Features](https://help.salesforce.com/s/articleView?id=sales.email_int_features.htm&type=5&language=en_US)
- [Email Template Builder Removal in Government Cloud](https://help.salesforce.com/s/articleView?id=000394953&type=1&language=en_US)
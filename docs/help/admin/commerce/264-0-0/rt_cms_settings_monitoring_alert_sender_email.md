---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c476fb5165f1aa91b31f1012b95ca0f0bb06c547a4928db50803e645e06da6fc
title: Configure the Monitoring Alert Sender Email for Point of Sale Hyperforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_monitoring_alert_sender_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_monitoring_alert_sender_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c14bece4498c446e07c2b8df6a7ca565170c3e0177f22b5794983b25343fbb4b
description: Set the verified email address that sends monitoring alerts for your store, so alert emails reach your recipients. This setting applies to Hyperforce only.
products:
  - Commerce
release: "264"
---
# Configure the Monitoring Alert Sender Email for Point of Sale Hyperforce

Set the verified email address that sends monitoring alerts for your store, so alert emails reach your recipients. This setting applies to Hyperforce only.

Verify the email address or domain that you want to use as the sender. See [Verify Domain or Email Identities](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_email_verify.htm&release=264.0.0&type=5 "Verify your domain or email address in Point of Sale CMS to begin the verification process. Verifying domains and email addresses confirms that you own them for secure, reliable communication.").

1. Go to **Integrations** | **Email Integration**. Confirm that the email address or domain shows as verified.
2. Go to **Store Management** | **Store Settings**.
3. Under the Modules tab, select Monitoring.
4. In the Monitoring alert sender email field, enter the verified email address.

The address that you enter applies to all configured monitoring alerts, including existing ones. If you change this value later, the sender changes for every monitoring alert.

When you create a monitoring policy, the sender field fills in with this address. You can also change the sender on the monitoring policy page. Go to **Advanced** | **Monitoring** to edit the policy. A change in either place updates the other place.

For descriptions of the other policy fields, see [Policy Management & User Subscription Setting](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_policy_management_settings.htm&release=264.0.0&type=5 "Create monitoring policies in Point of Sale CMS to designate email addresses for receiving alerts about subscription or application-based events.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The sender field can't be blank. If you enter an unverified address, the policy shows an error stating that the sender email must be a verified identity.
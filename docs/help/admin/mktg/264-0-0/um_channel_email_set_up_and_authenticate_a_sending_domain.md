---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3572ffd5d57d084a0860231d73c16c05d2990311c74f5399c446b01b17ee397c
title: Set Up and Authenticate a Sending Domain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_set_up_and_authenticate_a_sending_domain.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_and_authenticate_a_sending_domain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 998094eacc35f7540ad4194a8e81bf80b581c6e4e79a2c210c7d4e0b4d84efc3
description: Set up and verify your sending domains in Unified Messaging to authenticate that emails originate from your organization and not from Salesforce itself.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up and Authenticate a Sending Domain

Set up and verify your sending domains in Unified Messaging to authenticate that emails originate from your organization and not from Salesforce itself.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

Before configuring an authenticated domain, make sure that:

- You have administrative access to your organization’s DNS provider or domain registrar.
- You coordinate with your IT or network team to make DNS changes.
- You understand that DNS updates can take up to 48 hours to propagate. To verify the propagation status for DNS records, you can use a third-party DNS checker.

To set up and authenticate a sending domain:

1. From **Setup**, in the **Quick Find** box, enter Authenticated Domains, and then select **Authenticated Domains**.
2. Click **Add Domain**.
3. Review the prerequisites and click **Continue**.
4. Enter your sending subdomain (for example, `marketing.yourcompany.com`) and click **Submit**.
5. Unified Messaging generates the required DNS entries for your domain, including CNAME and DKIM records.
6. [Copy these DNS entries and add them to your DNS provider’s console.](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_configure_cname_records_with_your_dns_provider.htm&language=en_US&type=5)
7. After you add all the records, click **Verify Domain**.

After Salesforce verifies your domain, the status changes to Active, and the domain is ready for use.

#### See Also

- [Knowledge Article: Marketing Cloud Next Email Authenticated Domains Setup and DNS Tips](https://help.salesforce.com/s/articleView?id=001533984&type=1&language=en_US)
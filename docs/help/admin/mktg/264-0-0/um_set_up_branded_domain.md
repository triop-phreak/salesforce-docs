---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 300b980297e9ced0444af256b320e4d838cb6fd1930699ad3e9e4fcedf9a5a3e
title: Create a Branded Domain for Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_set_up_branded_domain.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_set_up_branded_domain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: deb3605844fa2347e832e39ec85d9565c038fa0530eb34ed33bc445bb1388b40
description: Use a branded domain to shorten URLs to personalized links. You can then use shortened text in your messages and use the links to track interactions. A branded domain requires a valid CA-signed HTTPS certificate.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create a Branded Domain for Unified Messaging

Use a branded domain to shorten URLs to personalized links. You can then use shortened text in your messages and use the links to track interactions. A branded domain requires a valid CA-signed HTTPS certificate.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

1. In Setup, in the Quick Find box, search for the appropriate domain page.
    1. For SMS domains, enter URL Shortening Domain, and then select **URL Shortening Domain**.
    2. For email domains, enter Links, and then select **Links** in the Email section of Unified Messaging.
2. Click **New Domain**.
3. Enter the name of your domain, and select the [CA-signed HTTPS certificate](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_uploading_signed_cert.htm&language=en_US) to use. This process automatically adds the prefix https:// to your URL. We recommend using a subdomain for this branded domain.
4. Save your domain.
5. Click the dropdown next to the domain record that you created and select **Details**.
6. Configure the required DNS CNAME record with your domain registrar. Work with your IT team to update your DNS settings and [authenticate the domain](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_domain.htm&language=en_US).
7. After the DNS information propagates, click **Status** to activate the domain.

After you activate the domain, you can select it for use when sending your messages. Shortened links expire in 90 days and after the links expire, subscribers receive a page not found error.

#### See Also

- [Generate a Certificate Signed by a Certificate Authority](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_uploading_signed_cert.htm&language=en_US)
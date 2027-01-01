---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78b8ee39c813e3d4b56880410d40e571806f30064674f29c6582f0c2cf4acd80
title: Sign Up for reCAPTCHA for Your Guest Referral Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_recaptcha_signup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_recaptcha_signup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d897bf3fe578a57fb7bde62a7827630e1b934d02015eed0e44856b432a89eb4c
description: To reduce misuse, we recommend adding reCAPTCHA v2 to your web form.
products:
  - Health
release: "264"
---
# Sign Up for reCAPTCHA for Your Guest Referral Site

To reduce misuse, we recommend adding reCAPTCHA v2 to your web form.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note reCAPTCHA is provided by Google. Follow Google's documentation for implementation details.

1. Sign up for reCAPTCHA on the [Google reCAPTCHA website](https://www.google.com/recaptcha/about/).
2. When you register your site, under reCAPTCHA type, select Challenge (v2) and the “I’m not a robot” checkbox.
3. For Domain, enter the URL of your guest referral Experience Cloud site.
4. Register your domain to receive a public and private key pair.
    
    Copy the Site Key and Secret Key into a text file. You need them when you use the Web-to-Case HTML Generator later.
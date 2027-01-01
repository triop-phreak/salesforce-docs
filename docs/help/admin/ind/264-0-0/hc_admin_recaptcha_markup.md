---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28bd1a4e08a62b83ef34c773beeecf219fb2437ae7be4998dadf72b17e9a42ce
title: Add reCAPTCHA Verification to Your Guest Referral Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_recaptcha_markup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_recaptcha_markup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86e934176efa1d5ac12acf5c6487306ca0d71cc1240260b8e11281fe7b13e528
description: Add markup and Google’s secret key to your guest referral Experience Cloud site.
products:
  - Health
release: "264"
---
# Add reCAPTCHA Verification to Your Guest Referral Site

Add markup and Google’s secret key to your guest referral Experience Cloud site.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d209931e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209931e66 ">To set up an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209931e66 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209931e66 ">To create, read, update, and delete trusted URLs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209931e66 ">Customize Application or Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **Builder** next to your guest referral site.
3. In Settings, click **Advanced** settings, and then click **Edit Head Markup**.
4. Enter this markup.
    
    This markup renders the reCAPTCHA component and sets the component up to fire events related to reCAPTCHA verification.
    
    ```html
    <script src="https://www.google.com/recaptcha/api.js"></script>
    <script type="text/javascript">
        document.addEventListener('grecaptchaRender', function(e) {
            grecaptcha.render(e.detail.element, {
                'callback': e.detail.callback,
                'expired-callback': e.detail.expiredCallback,
                'error-callback': e.detail.errorCallback,
                'sitekey' : e.detail.sitekey
            });
        });
        document.addEventListener('grecaptchaReset', function(e) {
            grecaptcha.reset();
        });
    </script>
    ```
5. Save your changes and then publish the site.
    
    When you add the Create Referral Omniscript to your site and publish the site, the Create Referral form shows the "I'm not a robot" checkbox and you must select it before you can submit the form.
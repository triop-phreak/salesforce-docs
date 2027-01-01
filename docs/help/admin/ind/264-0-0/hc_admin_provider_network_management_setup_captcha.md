---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37155a0abb10bafbcf934b49551a8e7e5821fb372828ee010078bf67257ad0bd
title: Set up reCAPTCHA for Your Provider Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_setup_captcha.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_setup_captcha.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d08ff583313935ed2648412710aff43feee8c10dd6840f31dcb12b55d832d6c6
description: Set up reCAPTCHA in the Experience Cloud sites to ensure that the provider applications are filled in by humans, not bots.
products:
  - Health
release: "264"
---
# Set up reCAPTCHA for Your Provider Experience Cloud Site

Set up reCAPTCHA in the Experience Cloud sites to ensure that the provider applications are filled in by humans, not bots.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101071e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101071e66 ">To set up reCAPTCHA:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101071e66 ">
              <p>Provider Network Management for Experience Cloud Sites</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

**Prerequisites**:

- Enable Digital Experiences
- Create an Experience Cloud site

1. Generate a Google reCAPTCHA site key, and copy the site key. For more information, go to [Create reCAPTCHA keys for websites](https://cloud.google.com/recaptcha-enterprise/docs/create-key-website).
2. From Setup, in the Quick Find box, enter Digital Experiences, and select **All Sites**.
3. Click **Builder** next to the Experience Cloud site for your providers.
4. Configure the security settings:
    1. In the Settings section, select **Security and Privacy**.
    2. Under Security Level, select **Relaxed CSP: Permit Access to Inline Scripts and Allowed Hosts** from the dropdown.
    3. Make sure **Lightning Locker** is turned on.
    4. To add Google as a trusted site, click **Add Trusted Site**. For Name, enter Google. For URL, enter [https://www.google.com](https://www.google.com). Make sure Active is selected, and then click **Add Site**.
    5. To add gstatic as a trusted site, click **Add Trusted Site**. For Name, enter gstatic. For URL, enter [https://www.gstatic.com](https://www.gstatic.com). Make sure Active is selected, and then click **Add Site**.
5. Add the Head Markup code:
    1. In the Settings section, select **Advanced**.
    2. Click **Edit Head Markup**, and then paste this code:
        
        `<script src="https://www.google.com/recaptcha/api.js"></script>`
        
        `<script type="text/javascript">`
        
        `/**`
        
        `* The custom LWC captcha component will fire 'grecaptchaRender' event to signal its readyness to show the Captcha.`
        
        `*`
        
        `* Below handles that event, renders the captcha component on the div thats passed in, and sets it up to fire various events based on the captcha life cycle.`
        
        `*/`
        
        `document.addEventListener('grecaptchaRender', function(e) {`
        
        `grecaptcha.render(e.detail.element, {`
        
        `'callback': e.detail.callback,`
        
        `'expired-callback': e.detail.expiredCallback,`
        
        `'error-callback': e.detail.errorCallback,`
        
        `'sitekey' : e.detail.sitekey`
        
        `});`
        
        `});`
        
        `</script>`
    3. Save your changes.
6. Add Google and Gstatic to the list of trusted URLs in your org:
    1. In Setup, find and select **Trusted URLs**.
    2. Click **New Trusted URLs** and add these URLs to the trusted URLs list:
        
        https://www.google.com
        
        https://www.gstatic.com
    3. Save your changes.
7. From Setup, in the Quick Find box, enter Remote Site Settings, and select it.
    1. Click **New Remote Site** and add these URLs to the trusted URLs list:
        
        - API name: Google
        - URL: https://www.google.com
        - Description: Enter a description.
        
        - API name: gstatic
        - URL: https://www.gstatic.com
        - Description: Enter a description.
    2. Save your changes.
8. Add the CaptchaSiteKey to the Provider Registration Omniscript that you''ve added to the Experience Cloud site previously:
    1. In the App Launcher, find and select **OmniStudio**.
    2. From the Omniscripts page, select either **HealthCloudPNM/ProviderRegistrationWorkflow** or **HealthCloudPNM/ProviderRegistrationWorkflowWithNPPES**.
    3. In the Omniscript Designer, click **New Version** to create a new version of the Omniscript.
    4. Select the **Initialise Captcha** set values element.
    5. Under Properties on the right pane, click **captchaSiteKey**, and in the Value field on the Edit Element Value page, add the site key that you generated and copied.
    6. Save your changes, and then click **Activate Version**
    7. Repeat these steps to add the CaptchaSiteKey to the Provider Nomination Omniscript that you''ve added to the Experience Cloud site previously: **HealthCloudPNM/ProviderNominationWorkflow** or **HealthCloudPNM/ProviderNominationWorkflowWithNPPES**.
9. Create sharing rules to make the CAPTCHA visible to the guest users.
    1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
    2. Create a sharing rule for the Omni Data Transformations object.
        
        - Enter a label and rule name.
        - Select the **Guest user access, based on criteria** rule type.
        - Specify the criteria for sharing records, as required.
        - Specify the users that you want to provide access to the data. For example, PNM Site Guest User.
        - Set **Read Only** as the default level of access.
        - Save your changes.
    3. Similarly, create sharing rules for these objects.
        
        - Omni Processes
        - Omni UI Cards
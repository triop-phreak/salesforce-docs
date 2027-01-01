---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18004509c813228877b117a2e0a1342d418c2b0fb7f8b089002df047e9a2b55b
title: Generate a Web Form with reCAPTCHA Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_guest_users_web_form_generate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_guest_users_web_form_generate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a196207f8c3c44fe5047557e02066252004decc0c54bed54aa9be19af526c0d
description: Before you can add reCAPTCHA verification to your guest referral Experience Cloud site, you must generate HTML code that includes a secret key pair registered on the Salesforce platform.
products:
  - Health
release: "264"
---
# Generate a Web Form with reCAPTCHA Verification

Before you can add reCAPTCHA verification to your guest referral Experience Cloud site, you must generate HTML code that includes a secret key pair registered on the Salesforce platform.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39452e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39452e66 ">To generate Web-to-Case HTML:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39452e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Web-to-Case HTML Generator in the Quick Find box, then select **Web-to-Case HTML Generator**.
2. Complete the reCAPTCHA fields.
    1. Leave **Include reCAPTCHA in HTML** selected.
    2. Next to the **reCAPTCHA API Key Pair** field, click the lookup, and then click **New**.
    3. Enter a nickname and the key pair that you obtained from Google.
    4. Save your changes to register the key pair on the Salesforce platform.
3. Click **Generate**.
4. Copy and paste the HTML, and then click **Finished**.

#### See Also

- [_Salesforce Help_: Generate and Test Your Web-to-Case Form](https://help.salesforce.com/s/articleView?id=service.web_to_case.htm&type=5&language=en_US)
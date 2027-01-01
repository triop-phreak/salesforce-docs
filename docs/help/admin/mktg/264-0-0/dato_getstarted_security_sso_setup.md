---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34c36eec473d71d19dade4554a3236eb0852b825956c9021ef7d7807f21ed828
title: Set Up SSO in Your Account in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_security_sso_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_security_sso_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60c24261d3209afd85db0d9133d13230824aad81e4a87f3abc26315a6551bc67
description: After you configure your identity provider, set up SSO in Marketing Cloud Intelligence with the information you configured.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up SSO in Your Account in Marketing Cloud Intelligence

After you configure your identity provider, set up SSO in Marketing Cloud Intelligence with the information you configured.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84924e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84924e41 ">To set up SSO in your account:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84924e41 ">Admin</td>

          </tr>
        </tbody>
      </table>

For more information about configuring identify providers, see [Identity Provider Configuration Settings with Marketing Cloud Intelligence SSO](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_security_sso_settings.htm&release=264.0.0&type=5 "Marketing Cloud Intelligence supports many providers. Each provider has its own requirements for setting up SSO.")

1. To the right of the navigation bar, click the dropdown arrow, and then click the **Account Settings** icon.
2. Select **Single Sign-On**.
3. To enable SSO, under **Single Sign-On Type**, select **SAML 2.0**.
4. Enter the remote login URL that you received from your identity provider.
5. Enter the X.509 certificate that you received from your identity provider. If your X.509 certificate is stored in a .pem file, open the file with a text editor and paste its contents in the text box.
6. (Optional) You can change the SAML’s NameID format (The default is urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified.)
7. If the authentication context is required, select **Require authentication context**.
8. Save your settings.
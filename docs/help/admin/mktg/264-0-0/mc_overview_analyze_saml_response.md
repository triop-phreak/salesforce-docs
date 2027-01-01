---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c33ec7d33a410436d53f0209e84836a01f9fbaa1ffec71e733dffc3f76f776f
title: Analyze a SAML Response
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_analyze_saml_response.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_analyze_saml_response.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1afac97612e3cee08f7d1f7e030a2072591696bf9aaddc3fdf0f0ba2adf8836f
description: Check the strength of the authentication signals that your SSO identity provider sends to Marketing Cloud Engagement, by using the SAML Response Analyzer.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Analyze a SAML Response

Check the strength of the authentication signals that your SSO identity provider sends to Marketing Cloud Engagement, by using the SAML Response Analyzer.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note The analyzer checks only authentication context strength. It doesn’t validate the signature, issuer, or timestamps in the response.

1. In Marketing Cloud Engagement Setup, go to **Security** | **Multi-Factor Authentication**.
2. In the SAML Response field, paste a SAML response from your identity provider.
    
    The analyzer analyzes SAML responses in these formats:
    
    - Raw XML
    - Base64-encoded XML
    - Compressed and Base64-encoded XML
3. Click **Analyze**.

The analyzer displays the results listed in this table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:50%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40296e100">Result</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40296e103">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40296e106">Possible Values</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e100 ">Overall Strength</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e103 ">A summary of the strength of the authentication in the response, based on the
              ACR and AMR values.</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e106 ">
              <ul>
                <li>Phishing-Resistant</li>

                <li>Strong</li>

                <li>Weak</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e100 ">Authentication Context (ACR)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e103 ">The strength of the ACR signal from the identity provider.</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e106 ">
              <ul>
                <li>Phishing-Resistant</li>

                <li>Strong</li>

                <li>Weak</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e100 ">Authentication Methods (AMR)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e103 ">The strength of the AMR signal from the identity provider.</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e106 ">
              <ul>
                <li>Phishing-Resistant</li>

                <li>Strong</li>

                <li>Weak</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The SAML response for a user must have a Strong or Phishing-Resistant signal. The response for an admin must have a Phishing-Resistant signal.

If the overall strength of the SAML signal is Weak, update your identity provider configuration to send stronger ACR or AMR signals. Alternatively, [turn on Marketing Cloud MFA](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mfa_sso_users.htm&release=264.0.0&type=5 "Turn on Marketing Cloud MFA to require multi-factor authentication (MFA) for single sign-on (SSO) users whose identity provider sends weak or missing MFA signals. It’s also a good practice to turn on Marketing Cloud MFA as a fallback option in case your identity provider stops sending strong MFA signals.") for your account.
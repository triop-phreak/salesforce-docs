---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5bbaba7c69767271f5ddb04286ae3001cb8bcbb2119162e262c281321afc2b4
title: Cross-Platform Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_google_wallet_cross_platform_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_google_wallet_cross_platform_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44bf4277c58e6d893e6195c92c14a12718bd4b8cf9b53215ab76fed2cc4e02ad
description: To successfully issue digital passes, you must complete specific configuration tasks across both the Google Cloud and Salesforce environments.
products:
  - Loyalty Management
release: "264"
---
# Cross-Platform Setup

To successfully issue digital passes, you must complete specific configuration tasks across both the Google Cloud and Salesforce environments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have Loyalty Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:28.985507246376812%">
        <col style="width:28.985507246376812%">
        <col style="width:42.028985507246375%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62340e66">&nbsp;</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62340e68"><strong>Environment</strong></th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62340e72"><strong>Configuration Actions</strong></th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d62340e66 "><strong>Integration Prerequisites and Setup</strong></td>

          <td data-label="Environment" class="slds-cell-wrap" style="vertical-align:top;" headers="d62340e68 ">Google</td>

          <td data-label="Configuration Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d62340e72 "><a name="loyalty_google_wallet_cross_platform_setup__ul_a1j_vks_13c"><!-- --></a>
            <ul id="loyalty_google_wallet_cross_platform_setup__ul_a1j_vks_13c">
              <li>Set up Google service account</li>

              <li>Create Google Cloud Project and enable APIs</li>

              <li>Configure Roles</li>

              <li>Set up Google Pay &amp; Wallet Console</li>

              <li>Set up Google Wallet API Issuer Account</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Environment" class="slds-cell-wrap" style="vertical-align:top;" headers="d62340e68 ">Salesforce</td>

          <td data-label="Configuration Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d62340e72 "><a name="loyalty_google_wallet_cross_platform_setup__ul_jtk_yks_13c"><!-- --></a>
            <ul id="loyalty_google_wallet_cross_platform_setup__ul_jtk_yks_13c">
              <li>Set up a Salesforce org</li>

              <li>Upload Java Keystore (JKS) certificate to Salesforce</li>

              <li>Create a JSON Web Token (JWT) External Credential</li>

              <li>Create Principals for JWT</li>

              <li>Create Named Credentials</li>

              <li>Enable External Credential Principals</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d62340e66 "><strong>Design Setup</strong></td>

          <td data-label="Environment" class="slds-cell-wrap" style="vertical-align:top;" headers="d62340e68 ">Google</td>

          <td data-label="Configuration Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d62340e72 "><a name="loyalty_google_wallet_cross_platform_setup__ul_ekj_cls_13c"><!-- --></a>
            <ul id="loyalty_google_wallet_cross_platform_setup__ul_ekj_cls_13c">
              <li>Design classes on the Google Pay and Wallet Console</li>

              <li>Customize Pass Visuals</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Environment" class="slds-cell-wrap" style="vertical-align:top;" headers="d62340e68 ">Salesforce</td>

          <td data-label="Configuration Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d62340e72 "><a name="loyalty_google_wallet_cross_platform_setup__ul_rry_gls_13c"><!-- --></a>
            <ul id="loyalty_google_wallet_cross_platform_setup__ul_rry_gls_13c">
              <li>Create digital pass template and add parameters</li>

              <li>Activate digital pass template</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d62340e66 "><strong>Runtime Execution</strong></td>

          <td data-label="Environment" class="slds-cell-wrap" style="vertical-align:top;" headers="d62340e68 ">Salesforce</td>

          <td data-label="Configuration Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d62340e72 ">
            <p>The Loyalty Management system performs these actions:</p><a name="loyalty_google_wallet_cross_platform_setup__ul_dfq_kls_13c"><!-- --></a>
            <ul id="loyalty_google_wallet_cross_platform_setup__ul_dfq_kls_13c">
              <li>Triggers invocable action</li>

              <li>Executes Flow upon member enrollment or voucher issuance</li>

              <li>Creates digital pass</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87a3f443778217485442d20bb66ed1ec4c603655c30beb9c7c03ac387014da8c
title: SAML Session Index Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/slo_saml_session_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.slo_saml_session_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 328ab221aae6e0141c85a00d9041267b1a14627fd54592b224466eca1275cf04
description: Salesforce supports session index parameters in requests and responses with SAML single logout (SLO). When a user logs out of a connected app registered for SAML SLO, the session index parameter is required to identify which user session to end.
products:
  - Security
release: "264"
---
# SAML Session Index Support

Salesforce supports session index parameters in requests and responses with SAML single logout (SLO). When a user logs out of a connected app registered for SAML SLO, the session index parameter is required to identify which user session to end.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25268e50">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25268e50 ">To view the settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25268e50 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25268e50 ">To edit the settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25268e50 ">
            <p>Customize Application </p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;"> Modify All Data</p>
          </td>

        </tr>
      </tbody>
    </table>

As the identity provider, Salesforce generates and sends the session index parameter to the service provider during SAML single sign-on (SSO). Depending on the application initiating SLO, one of these processes occurs.

- If Salesforce initiates SLO, Salesforce sends the same session index parameter with the logout request to the service provider.
- If the service provider initiates SLO, Salesforce sends the SAML SLO request to the other service providers participating in the current session. The other service providers post a logout response to Salesforce. Salesforce then returns the logout response to the initiating service provider.

As the service provider, Salesforce receives and stores the session index parameter sent from the identity provider during SSO. If the identity provider initiates SLO, Salesforce sends a logout response. If Salesforce initiates the SLO, it sends the same session index parameter with the logout request to the identity provider.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note If the identity provider sends more than one session index parameter, Salesforce stores only the first one that it receives. The session index parameter can’t be more than 512 characters.
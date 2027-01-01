---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e8e246ba48c24a6e26affd85b1b216016c01f21659be2db77250938913ee407
title: Set Up Named Credential
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57354e1535181f57c691710254eac742683b01ba6aa538c80f4b81e3a3385524
description: To integrate Billing Resolution with standard industry external billing systems, such as Aria Billing, an HTTP callout as Action is used within the flow. Use named credentials to store and manage the credentials needed for HTTP callouts from Salesforce to external APIs. Salesforce manages all authentication for callouts that specify a named credential as the callout endpoint, helping you skip the remote site settings for the site defined in the named credential.
products:
  - Communications
release: "264"
---
# Set Up Named Credential

To integrate Billing Resolution with standard industry external billing systems, such as Aria Billing, an HTTP callout as Action is used within the flow. Use named credentials to store and manage the credentials needed for HTTP callouts from Salesforce to external APIs. Salesforce manages all authentication for callouts that specify a named credential as the callout endpoint, helping you skip the remote site settings for the site defined in the named credential.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103616e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103616e69 ">To set up a named credential:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103616e69 ">
              <p>Manage Named Credentials </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create an external credential.
    1. From Setup, in the Quick Find box, enter Named Credentials and select it.
    2. On the External Credential tab, click **New**.
    3. Enter a name and a label for the external credential.
    4. Select the applicable authentication protocol.
    5. Save your changes.
2. Create an external credential principal.
    1. From Setup, in the Quick Find box, enter Named Credentials and select it.
    2. On the External Credential tab, select the external credential that you created.
    3. In the Principals section, click **New**.
    4. Enter the parameter name.
    5. Save your changes.
3. Create a named credential.
    1. From Setup, in the Quick Find box, enter Named Credentials and select it.
    2. On the Named Credential tab, click **New**.
    3. Enter a name and a label for the named credential.
    4. Enter your billing system API URL as the URL.
        
        For example, if you’re using Aria Billing, use the URL provided by Aria.
    5. Turn on Enabled for Callouts.
    6. Select the external credential that you created.
    7. Save your changes.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22a2bc92eb906ac231d3697115419717131e49fb953c2a6d37da509fe41838eb
title: Set Up Your DocuSign Account Site as a Trusted Site in Experience Site Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_add_csp_experience_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_add_csp_experience_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3094a16f062f1ebaa727f2e455cd38ce122617b75b38d6d67ad7ab5837b6a4f
description: Promote security by adding the site URL of your DocuSign account as a Content Security Policy (CSP) trusted site for your Provider Portal experience cloud site. CSP is a W3C standard that defines rules to control the source of content that a page can load. Configure a CSP trusted site by adding the site’s URL to the list of allowed sites.
products:
  - Health
release: "264"
---
# Set Up Your DocuSign Account Site as a Trusted Site in Experience Site Builder

Promote security by adding the site URL of your DocuSign account as a Content Security Policy (CSP) trusted site for your Provider Portal experience cloud site. CSP is a W3C standard that defines rules to control the source of content that a page can load. Configure a CSP trusted site by adding the site’s URL to the list of allowed sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and
                Health Cloud for Experience Cloud Sites</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d241796e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241796e66 ">To create a CSP trusted site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241796e66 ">
              <p>Customize Application or Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Set Up
                Experiences AND View Setup and Configuration </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Digital Experiences, click **All Sites**.
2. Click **Builder** next to your Provider Portal experience cloud site.
3. Under Settings, click **Security & Privacy**, and go to the Content Security Policy (CSP) section.
4. Set Security level to **Relaxed CSP: Permit Access to Inline Scripts and Allowed Hosts**.
5. Click **Add Trusted Site** to add the CSP trusted site details.
6. Enter the name and URL of your DocuSign account site.
7. Activate the site and click **Add Site**.
8. Publish the site.
    
    Your DocuSign account site is now added as a trusted site for your Provider Portal experience cloud site.

#### See Also

- [_Salesforce Help_: Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5&language=en_US)
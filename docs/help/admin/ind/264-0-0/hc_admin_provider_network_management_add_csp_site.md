---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58469afec6afb42f9a98e1186b2e453956c4083353a6489c29cd8b377336750f
title: Set Up Your DocuSign Account Site as a Trusted Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_add_csp_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_add_csp_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13ffb4ab29e5cda4cb2a702d795611cb771067efd1b2c611d8058b16231f8215
description: Promote security by adding the site URL of your DocuSign account as a trusted URL with Content Security Policy (CSP) directives. CSP is a W3C standard that defines rules to control the source of content that a page can load. Configure a CSP trusted site by adding the site’s URL to the list of allowed sites.
products:
  - Health
release: "264"
---
# Set Up Your DocuSign Account Site as a Trusted Site

Promote security by adding the site URL of your DocuSign account as a trusted URL with Content Security Policy (CSP) directives. CSP is a W3C standard that defines rules to control the source of content that a page can load. Configure a CSP trusted site by adding the site’s URL to the list of allowed sites.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d250603e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250603e66 ">To create a CSP trusted site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250603e66 ">Customize Application or Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. Add your DocuSign account site as a trusted URL in Setup.
2. Enable all the check boxes in the CSP Directives section.
    
    For details, see [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5&language=en_US) .

#### See Also

- [_Salesforce Help_: Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5&language=en_US)
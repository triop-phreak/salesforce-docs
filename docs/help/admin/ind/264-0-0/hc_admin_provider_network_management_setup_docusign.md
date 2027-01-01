---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1de1aa0385e03fa3e3efb64af0a9d9de449aa291ab6f26cb207f3670691e34c0
title: Set Up DocuSign Integration for Provider Network Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_setup_docusign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_setup_docusign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49b7740a28991829196dcba1c2ca270bbbc99eab93909c730ed6395647801dd3
description: Help your credentialing specialists easily generate the credentialing application form for their providers by setting up DocuSign integration for Provider Network Management. Providers can then sign the credentialing application form and give their consent to join the payer’s network.
products:
  - Health
release: "264"
---
# Set Up DocuSign Integration for Provider Network Management

Help your credentialing specialists easily generate the credentialing application form for their providers by setting up DocuSign integration for Provider Network Management. Providers can then sign the credentialing application form and give their consent to join the payer’s network.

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
    </table>

Enable providers to sign DocuSign forms in an Omniscript or email them a copy of the document to sign at their convenience. DocuSign integration requires an active DocuSign account.

- **[Upload the Provider Credentialing DocuSign Template to Your DocuSign Account](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_upload_docusign_template.htm&release=264.0.0&type=5)**  
    Create a DocuSign account and upload the sample credentialing DocuSign template to your account. Salesforce provides this sample template to help your users generate the provider’s credentialing application form with minimum setup. Depending on your business needs, you can use the sample template with or without any modifications.
- **[Update the Credentialing Omniscript to Use Your DocuSign Template](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_update_credentialing_os.htm&release=264.0.0&type=5)**  
    Help your credentialing specialists generate a credentialing application form when providers complete the credentialing process. Add the provider credentialing DocuSign template that you uploaded to your DocuSign account to the Credentialing Omniscript. The Omnistudio Data Mapper in the Omniscript saves all the input given by providers and generates the credentialing application based on this template.
- **[Update the Verification OmniScript to Use Your DocuSign Template](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_update_verification_os.htm&release=264.0.0&type=5)**  
    Help your credentialing specialists regenerate a credentialing application when provider input changes during the verification process. Add the provider credentialing DocuSign template that you uploaded to your DocuSign account to the Primary Source Verification Omniscript. The Omnistudio Data Mapper in the OmniScript saves the latest input given by providers and regenerates the credentialing application based on this template.
- **[Configure Remote Site Settings for Your DocuSign Account Site](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_remote_site_settings.htm&release=264.0.0&type=5)**  
    Before your Salesforce org interacts with an external site, you must register the site in the Remote Site Settings page, or else the interaction fails. Register your DocuSign account site.
- **[Set Up Your DocuSign Account Site as a Trusted Site](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_add_csp_site.htm&release=264.0.0&type=5)**  
    Promote security by adding the site URL of your DocuSign account as a trusted URL with Content Security Policy (CSP) directives. CSP is a W3C standard that defines rules to control the source of content that a page can load. Configure a CSP trusted site by adding the site’s URL to the list of allowed sites.
- **[Set Up Your DocuSign Account Site as a Trusted Site in Experience Site Builder](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_add_csp_experience_site.htm&release=264.0.0&type=5)**  
    Promote security by adding the site URL of your DocuSign account as a Content Security Policy (CSP) trusted site for your Provider Portal experience cloud site. CSP is a W3C standard that defines rules to control the source of content that a page can load. Configure a CSP trusted site by adding the site’s URL to the list of allowed sites.
- **[Set up a Connected App for DocuSign Integration in Provider Network Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_setup_docusign_connect_app.htm&release=264.0.0&type=5)**  
    Configure a connected app for integrating DocuSign with Provider Network Management. The connected app enables DocuSign to communicate with Provider Network Management by using APIs and standard protocols.
- **[Update DocuSign Account Id In Omnistudio Data Mapper](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_update_docusign_account_id.htm&release=264.0.0&type=5)**  
    Your credentialing specialist can verify whether the DocuSign sent to the provider after primary source verification is signed. Update the default DocuSign Account ID in the Omnistudio Data Mapper Interface with your DocuSign Account ID.
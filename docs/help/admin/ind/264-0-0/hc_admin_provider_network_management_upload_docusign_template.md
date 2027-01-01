---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b368c5f4387d85190fcf33a660abe0de56aba8047dc2ddfc9a1f214763a9bc8
title: Upload the Provider Credentialing DocuSign Template to Your DocuSign Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_upload_docusign_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_upload_docusign_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99238e5a80bcf83fa35344509dfedad572de5a1e66ce16ad60f474ca353bf5b4
description: Create a DocuSign account and upload the sample credentialing DocuSign template to your account. Salesforce provides this sample template to help your users generate the provider’s credentialing application form with minimum setup. Depending on your business needs, you can use the sample template with or without any modifications.
products:
  - Health
release: "264"
---
# Upload the Provider Credentialing DocuSign Template to Your DocuSign Account

Create a DocuSign account and upload the sample credentialing DocuSign template to your account. Salesforce provides this sample template to help your users generate the provider’s credentialing application form with minimum setup. Depending on your business needs, you can use the sample template with or without any modifications.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124788e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124788e66 ">To upload the credentialing DocuSign template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124788e66 ">Health Cloud Provider Network Management permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Salesforce provides the sample template to help you with your initial setup. It’s not mandatory to use it. You can also define your own template, upload it to your account, and complete the rest of the configurations.

1. Create a [DocuSign](https://www.docusign.com/) account.
2. Click **Templates**.
3. Click **New**, then click **Upload Template**.
4. Upload the sample template that Salesforce provides to your DocuSign account. Reach out to your Salesforce contact for help.
    
    The sample template is available in the [Provider Network Management repository](https://github.com/SFDC-Assets/healthcloud-pnm-assets).
5. Save your changes.

After uploading the template:

- [Integrate DocuSign with Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_integrate_docusign_with_omniscripts_23535.htm&type=5&language=en_US).
    
    This setup creates a secure connection between your DocuSign account and your Salesforce org and enables Omnistudio to retrieve document templates from DocuSign.
- Update the sample template, as per your business needs. This step is optional.
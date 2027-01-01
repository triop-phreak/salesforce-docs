---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41b7ee075338e7b491bf4f3db92cbf8d39fb1ed5df90366194f2f66dfbbcf52e
title: Export Document Templates from a Salesforce Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_export_document_templates_from_a_salesforce_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_export_document_templates_from_a_salesforce_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5d3ae68a81ae09ad468f9992186691a0585e4ebd055e649ec3009ebb10879d7
description: To export document templates from the source organization, ensure that the Document Templates Export setting is turned on. After enabling the setting, you can include the templates in a managed package for export. To export templates that were created before enabling the Document Templates Export setting, first turn on the setting, and then deactivate or activate, and save the preexisting templates.
products:
  - Salesforce Document Generation
release: "264"
---
# Export Document Templates from a Salesforce Org

To export document templates from the source organization, ensure that the Document Templates Export setting is turned on. After enabling the setting, you can include the templates in a managed package for export. To export templates that were created before enabling the Document Templates Export setting, first turn on the setting, and then deactivate or activate, and save the preexisting templates.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15613e70">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15613e72">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d15613e70 ">To export and import templates:</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d15613e72 ">
              <p style="margin-bottom:0;">DocGen Designer permission set</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Omni Interaction, and then select **Omnistudio Settings.**
2. Turn on **Omnistudio Metadata**.
3. In the Quick Find box, enter Packaging, and then select **Package Manager**.
4. Click **New**.
5. Enter the package name.
6. Save your changes.
7. On the Components tab, click **Add**.
8. Select **Document Template Config** as the component type.
9. Select the document template named {documentTemplateName}\_{versionNumber}.
10. Click **Add to Package**.
11. On the Components tab, click **Add**.
12. Select **Omni Data Transform Config** as the component type.
13. Select the Omnistudio Data Mapper named {DRName}\_{versionNumber} associated with your templates.
14. Click **Add to Package**.
15. In the Package Detail section, click **Upload**.
16. Enter a version name.
17. Click **Upload**.
18. Copy the installation URL to use it to install the managed package in the target org.
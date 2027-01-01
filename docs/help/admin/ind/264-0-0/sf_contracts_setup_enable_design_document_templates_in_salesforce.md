---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee3b143033a113666d23d837e1b07e666e97b6488ba8f8e35673120cf955df39
title: Enable Design Document Templates in Salesforce Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_setup_enable_design_document_templates_in_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_enable_design_document_templates_in_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61c33163561d2500a4df2fe1dbe3c4debad6f14fc1fd0b11c6ab911f97825527
description: Use Design Document Template to create DOCX, PPT, and Microsoft 365 Word templates in Salesforce. You can also integrate tokens or variables in the templates by replacing tokens with object values. When you enable the Design Document Templates in Salesforce setting, the application automatically creates the Docgen Document Template Library if not already available. To use Microsoft 365 Word, you need the Microsoft Word 365 PSL, included with the Salesforce Contracts license.
products:
  - Salesforce Document Generation
release: "264"
---
# Enable Design Document Templates in Salesforce Setting

Use Design Document Template to create DOCX, PPT, and Microsoft 365 Word templates in Salesforce. You can also integrate tokens or variables in the templates by replacing tokens with object values. When you enable the Design Document Templates in Salesforce setting, the application automatically creates the Docgen Document Template Library if not already available. To use Microsoft 365 Word, you need the Microsoft Word 365 PSL, included with the Salesforce Contracts license.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note If you installed the Omnistudio, Insurance (INS), or Industries Communications, Media, Energy & Utilities (CME) managed package, leave **Design Document Templates in Salesforce** turned off to keep using the **Document Template Designer** tab.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">USER PERMISSIONS NEEDED</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">To enable the setting:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">CLM Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Document Generation, and then select **General Settings**.
2. Turn on **Design Document Templates in Salesforce**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)
    
    Note If **Design Document Template** doesn't appear in the App Launcher immediately after you turn on **Design Document Templates in Salesforce**, caching can hide the tab. Log out of Salesforce and log back in.
    
    After you enable the setting and assign DocGen Designer permission set, the **Design Document Template** is visible from the App Launcher.
3. Optional: To show the tab without logging out, edit the **Design Document Template** tab on the user's profile.
    1. Under **Object Settings**, edit the **Design Document Template** tab.
    2. Set **Tab Settings** to **Default Off**, and save your changes.
    3. Set **Tab Settings** to **Default On**, and save your changes.
        
        **Design Document Template** appears in the App Launcher.
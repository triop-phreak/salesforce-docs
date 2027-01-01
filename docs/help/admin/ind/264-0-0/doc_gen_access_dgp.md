---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4451e2752825c65a27f8885fd56796005bc040173bc09b790b8b00685b3fe61d
title: Enable Access to Document Generation Processes from the App Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_access_dgp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_access_dgp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7eb74e4899134f401a5b6054e306622bbee56600f44e659fa80c243d07ab7ebe
description: By default, the Document Generation Processes app isn't visible in the App Launcher. To make it available, update the user's profile settings.
products:
  - Omnistudio Document Generation
release: "264"
---
# Enable Access to Document Generation Processes from the App Launcher

By default, the Document Generation Processes app isn't visible in the App Launcher. To make it available, update the user's profile settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">REQUIRED EDITIONS</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Unlimited</strong>, <strong class="uicontrol">Professional</strong>, and <strong class="uicontrol">Developer Editions</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">User Permissions Needed </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To make document generation processes visible in App Launcher:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">DocGen Designer</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click **Edit** next to the user whose profile needs access to the Document Generation Processes page.
3. Under General Information, click the profile link.
4. Click **Object Settings**.
5. Search for Document Generation Processes, and then select **Document Generation Processes**.
6. Click **Edit**.
7. For Tab Settings, select **Default On**.
8. Save your changes.
    
    Users with this profile can now find and select Document Generation Processes from the App Launcher.
9. To create a Document Generation Process (DGP) request.
    1. From the App Launcher, find, and click **Document Generation Processes**.
    2. Click **New**.
    3. Enter the details of the document generation process.
        
        See [DocumentGenerationProcess](https://developer.salesforce.com/docs/atlas.en-us.clm_developer_guide.meta/clm_developer_guide/sforce_api_objects_documentgenerationprocess.htm?q=request%20text).
    4. Save your changes.
        
        The document generation process is created, and it opens on the Details tab.
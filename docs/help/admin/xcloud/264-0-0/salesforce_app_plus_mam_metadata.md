---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66df9aa7bb3531e8170c1a396a78375a94fc02356f57f8080dad3b9354e5fc06
title: Install the Metadata (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_plus_mam_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_mam_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e909f4036b758447a0de9e0fba0625e5ee4bc584aa0a9951df85920e8ab5f3f8
description: Metadata is the information that describes the configuration of your org.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Install the Metadata (Optional)

Metadata is the information that describes the configuration of your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Enhanced Mobile Security available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Enhanced Mobile Security available in: Production Orgs and Sandbox</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2914e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2914e65 ">To create and modify Enhanced Mobile App Security settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2914e65 ">
              <p>Manage Enhanced Mobile App Security</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify Metadata</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_important.png)

Important Workbench (https://workbench.developerforce.com) is an open-source tool for interacting with your org. However, because Salesforce doesn’t maintain Workbench, we can’t address issues or bugs related to using it in Spring ‘24. For more information, see [Replace Workbench With Salesforce Developer Tools](https://help.salesforce.com/s/articleView?id=release-notes.rn_tools_workbench.htm&language=en_US)

To install metadata, you must have a `RealTimeEvent` platform license

1. Go to your email and verify your account.
2. In a new browser tab, go to Workbench ([https://workbench.developerforce.com/login.php](https://workbench.developerforce.com/login.php)).
3. Review the terms of service and check the **I agree to the terms of service** box.
4. Click **Login with Salesforce** and log in with your credentials.
5. Click **Allow** for the Workbench Connected app.
6. From the header dropdown menu, go to **Migration** | **Deploy**.
7. Download the zip file located [here](https://www.dropbox.com/s/nwyyyi8u496yc2v/mobile-security-custom-metadata.zip?dl=0).
8. Check the following boxes:
    
    - Rollback On Error
    - Single Package
    
    ![Workbench](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/mobile_security_metadata_1.png)
9. Click **Next** then **Deploy**.

Upon completion, your Workbench Metadata API Process Status should look like the image.

![Workbench Status](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/mobile_security_metadata_2.png)

Verify the Deployment

- Log in to your org as the Admin and go to Setup.
- From Setup enter Apex Triggers in the Quick Find box, then select **Apex Triggers**.
- Verify the four new Apex triggers.
- From Setup enter Object Manager in the Quick Find box, then select **Object Manager**.
- Verify the four new objects.
- From Setup enter Tabs in the Quick Find box, then select **Tabs**.
- Verify the four new tabs.

To avoid test failures, remove any metadata deployed from the step if your license expires.
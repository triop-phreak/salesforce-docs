---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd7e9280b42e0cb3b6813ed1528b9673aca2185f682e6cee52d7737507e08969
title: Install the Metadata (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_security_mam_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mam_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 321c8a90044665c22d73e7520485e3fd7f0008fd1e86299e37a212350791bf21
description: Metadata is the information that describes the configuration of your org.
products:
  - Security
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1277e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1277e61 ">To create and modify Enhanced Mobile App Security settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1277e61 ">
              <p>Manage Enhanced Mobile App Security</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify Metadata</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mobile_security-264-0-0-production-enus/e6b1fb53-b546-4e0d-ad44-6b72e3053f83/images/icon_important.png)

Important Workbench (https://workbench.developerforce.com) is an open-source tool for interacting with your org. However, because Salesforce doesn’t maintain Workbench, we can’t address issues or bugs related to using it in Spring ‘24. For more information, see [Replace Workbench With Salesforce Developer Tools](https://help.salesforce.com/s/articleView?id=release-notes.rn_tools_workbench.htm&language=en_US)

1. Go to your email and verify your account.
2. In a new browser tab, go to Workbench ([https://workbench.developerforce.com/login.php](https://workbench.developerforce.com/login.php)).
3. Review the terms of service and check the **I agree to the terms of service** box.
4. Click **Login with Salesforce** and log in with your credentials.
5. Click **Allow** for the Workbench Connected app.
6. From the header dropdown menu, go to **Migration** | **Deploy**.
7. Download the zip file located [here](https://www.dropbox.com/s/nwyyyi8u496yc2v/mobile-security-custom-metadata.zip?dl=0).
8. Check **Rollback On Error** and **Single Package**.
    
    ![Workbench](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mobile_security-264-0-0-production-enus/e6b1fb53-b546-4e0d-ad44-6b72e3053f83/mobile_security/images/mobile_security_metadata_1.png)
9. Click **Next** then **Deploy**.

Upon completion, your Workbench Metadata API Process Status should look like this image.

![Workbench Status](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mobile_security-264-0-0-production-enus/e6b1fb53-b546-4e0d-ad44-6b72e3053f83/mobile_security/images/mobile_security_metadata_2.png)

Verify the Deployment

- Log in to your org as the Admin and go to Setup.
- From Setup enter Apex Triggers in the Quick Find box, then select **Apex Triggers**.
- Verify the four new Apex triggers.
- From Setup enter Object Manager in the Quick Find box, then select **Object Manager**.
- Verify the four new objects.
- From Setup enter Tabs in the Quick Find box, then select **Tabs**.
- Verify the four new tabs.

To avoid test failures, remove any metadata deployed from the step if your license expires.
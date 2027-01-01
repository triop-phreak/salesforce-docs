---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9d7c8af6f5ead6a41879789bcc92334218fe16b53cc4c486c5316611f7ae945
title: Manually Update Remote Site Settings for Flexcards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_manually_update_remote_site_settings_for_flexcards_43272.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_manually_update_remote_site_settings_for_flexcards_43272.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f79bff7f784ea100f6fbfbfe2bb73f5cd21ab6a0ea6afb015ea223d38045b87
description: Manually grant access to your org domains to enable LWC features such as Preview. When spinning a new org or new installation, the Tooling API calls necessary for LWC may fail if the Remote Site Setting page in your org does not include the URLs required. The required URLs are your org's lightning.force.com URL and the vf.force.com URL of the Visualforce page that contains the Flexcard Designer.
products:
  - Omnistudio
release: "264"
---
# Manually Update Remote Site Settings for Flexcards

Manually grant access to your org domains to enable LWC features such as Preview. When spinning a new org or new installation, the Tooling API calls necessary for LWC may fail if the Remote Site Setting page in your org does not include the URLs required. The required URLs are your org's lightning.force.com URL and the vf.force.com URL of the Visualforce page that contains the Flexcard Designer.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_note.png)

Note In Winter '24 and later releases, configuring Remote Site Settings for Flexcards isn't necessary, and the warning message about Remote Site Settings no longer appears on the Flexcards tab.

See [Remote Site Settings](https://help.salesforce.com/articleView?id=xcloud.configuring_remoteproxy.htm&type=5&language=en_US).

1. In your org, open any Flexcard to view the Flexcard Designer, and click the Preview link in the submenu.
2. Right-click in the white space that contains your Flexcard content to view the menu options in a popup. Select **View Frame Source** to open the iframe in a new browser tab, and copy your `vf.force.com` domain from the address bar. For example, https://MyDomainName\--c.vf.force.com.
    
    ![Preview browser frame source](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/omnistudio_installation/images/flexcards_preview_view_frame_source.png)
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/omnistudio_installation/images/org_domain_for_vf_remote_site_url.png)
3. In your org, go to Setup > Security > Remote Site Settings.
4. Confirm that your org domains are not listed in the **Remote Site URL** column.
    
    ![View Remote Site URL column in Setup, Remote Site Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/omnistudio_installation/images/no_domain_in_remote_site_url_column.png)
5. Click **New Remote Site**.
6. Enter a **Remote Site Name** without spaces for the vf.force.com domain. For example, enter LWC\_VF.
7. Enter your copied vf.force.com URL in **Remote Site URL**. For example, enter https://MyDomainName\--c.vf.force.com.
8. Confirm that the **Active** checkbox is enabled.
9. Click **Save**.
10. Repeat steps 3 and 5.
11. Enter a **Remote Site Name** without spaces for the lightning.force.com domain. For example, enter LWC\_LF.
12. Enter the lightning.force.com URL visible in the address browser bar on all pages in your org. For example, enter https://whitmanco.lightning.force.com.
13. Repeat steps 8 and 9.
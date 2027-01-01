---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0535ce6191c70fd0d0ccb2de8c4406f4050a644faecae97f680a151ddab3b9b2
title: Install the Vlocity Installation Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_install_the_installation_assistant_asof242.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_install_the_installation_assistant_asof242.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92c4581375bad50c32dfccebc26b8b5717033cbb065df65a654348630be36b4c
description: To make it easier to configure Insurance after installing or upgrading, install the unmanaged package that contains the Installation Assistant.
products:
  - Insurance
release: "264"
---
# Install the Vlocity Installation Assistant

To make it easier to configure Insurance after installing or upgrading, install the unmanaged package that contains the Installation Assistant.

1. Go to the [Insurance Release Summary](https://help.salesforce.com/s/articleView?id=ind.insurance_release_summary.htm&release=264.0.0&type=5 "Get release summaries for Insurance minor releases delivered each Winter, Spring, and Summer.") and click the link for the Installation Assistant Package that matches the version of Insurance you want to configure.
2. On the Install window, select **Rename conflicting components in package**.
3. Select which users to install Installation Assistant for, then click **Install**.
4. Verify that the Installation Assistant is installed in your org:
    1. From Setup, in the **Quick Find Box**, enter Installed Packages, and then select **Installed Packages**.
    2. Confirm that the Vlocity Installation Assistant package is present.

- **[Uninstall the Vlocity Installation Assistant](https://help.salesforce.com/s/articleView?id=ind.insurance_install_the_installation_assistant_asof242.htm&release=264.0.0&type=5)**  
    After you complete all the steps for an installation or upgrade, uninstall the Vlocity Installation Assistant. Or, if you're upgrading and have a version of the Vlocity Installation Assistant from an earlier release, uninstall it before you install the new Vlocity Installation Assistant.

## Uninstall the Vlocity Installation Assistant

After you complete all the steps for an installation or upgrade, uninstall the Vlocity Installation Assistant. Or, if you're upgrading and have a version of the Vlocity Installation Assistant from an earlier release, uninstall it before you install the new Vlocity Installation Assistant.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

If you're upgrading to a minor release that's built on the same major release your org is already on, you don't have to uninstall the Installation Assistant package.

1. From Setup, in the **Quick Find Box**, enter Installed Packages, and then select **Installed Packages**.
2. Find the Vlocity Installation Assistant package.
    
    It has a name similar to **Vlocity\_Installation\_Assistant\_INS**.
3. On the Vlocity Installation Assistant package line, click **Uninstall**.
4. Scroll to the bottom of the page and choose **Save a copy of this package's data for 48 hours after uninstall**.
5. Select **Yes, I want to uninstall this package and permanently delete all associated components**.
6. Click **Uninstall**.
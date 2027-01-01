---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75e0401a7abb56e47c6a540b99d6f096f5f1f28e5953ac07af77359e7493e9b7
title: Install Unmanaged Packages for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_install_unmanaged_packages_asof242.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_install_unmanaged_packages_asof242.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d85697c07468dddd2540f139375662271c5adccdcb05cbaf817b2b22e314c20f
description: The Insurance unmanaged package contains custom record pages. The Insurance FSC unmanaged package contains Digital Experience Site templates.
products:
  - Insurance
release: "264"
---
# Install Unmanaged Packages for Insurance

The Insurance unmanaged package contains custom record pages. The Insurance FSC unmanaged package contains Digital Experience Site templates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Before you can install the Insurance FSC Unmanaged Package, you need to enable Digital Experience Sites. To learn how, see [Enable Digital Experiences](https://help.salesforce.com/s/articleview?id=experience.networks_enable.htm&type=5).

1. Ensure the Party.EnablePartyModel custom setting exists in your org and is enabled:
    1. From Setup, in the **Quick Find** box, enter Custom Settings.
    2. Click **Custom Settings**.
    3. Click **Trigger Setup**.
    4. Next to **Trigger Setup** click **Manage**.
    5. Click **New**. The Trigger Setup Edit page opens.
    6. In the **Name** field, enter Party.EnablePartyModel..
    7. Select the **Trigger On** checkbox to enable the trigger.
2. Go to the [Insurance Release Summary](https://help.salesforce.com/s/articleView?id=ind.insurance_release_summary.htm&release=264.0.0&type=5 "Get release summaries for Insurance minor releases delivered each Winter, Spring, and Summer.") and click the link for the most recent unmanaged package.
3. On the Install window, select **Rename conflicting components in package**.
4. Select which users to install the unmanaged package for, then click **Install**.
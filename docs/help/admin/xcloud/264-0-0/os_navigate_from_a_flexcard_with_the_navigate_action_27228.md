---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90286dc5f9adf5b67f1ac497f177ee33f9af4ac7979e7800e75b08b4c1a8aef9
title: Set Up Navigation on a Flexcard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_navigate_from_a_flexcard_with_the_navigate_action_27228.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_from_a_flexcard_with_the_navigate_action_27228.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 572811079ed8e40fa8da9388a52bcd4919d8758b1220c3b266975bab5e2e06fb
description: Enable navigation to an external URL, a Lightning page, a page in an Experience Builder Aura site, or any Salesforce page. For example, when a policyholder views their account policies on a Flexcard, they can click a button that opens a selected policy record page.
products:
  - Omnistudio
release: "264"
---
# Set Up Navigation on a Flexcard

Enable navigation to an external URL, a Lightning page, a page in an Experience Builder Aura site, or any Salesforce page. For example, when a policyholder views their account policies on a Flexcard, they can click a button that opens a selected policy record page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Looking to add an Omniscript as your target URL? Use the [Omniscript action type](https://help.salesforce.com/s/articleView?id=xcloud.os_launch_an_omniscript_from_a_flexcard_27563.htm&type=5&language=en_US) instead. The Navigate action type is intended for external pages.

After you select the navigate action type, enter information as needed. The target format depends on the target type:

- For standard apps, enter the app target as `standard__[appName]`.
- For custom apps, enter the app target as `[namespace]__[appName]`.
    
    For example, if your app target name is `accountList`, enter `standard_accountList` or `vloc_accountList`, where `vloc` is the namespace.
- For components, enter the component name as`[namespace]__[componentName]`. For example, enter `vloc_accountList`, where `vloc` is the namespace and `accountList` is the name of the component.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_tip.png)

Tip

To create a link that opens your users’ default mail client, select the web page target type and in the URL, enter `mailto`. For example, enter `mailto:janedoe@acme.org`.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d88a022a006939305a2490b12d23957d059ae6115e89016312f362badf349a98
title: Test the Standard Designer in a Cloned Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_clone_org_for_standard_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_clone_org_for_standard_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 428281ce485fe5ce687f71b9d76119411f5b798fe92d8deabf68ddd6386df127
description: To troubleshoot issues arising out of using the standard designer, we recommend that you test the designer in a cloned org.
release: "264"
---
# Test the Standard Designer in a Cloned Org

To troubleshoot issues arising out of using the standard designer, we recommend that you test the designer in a cloned org.

1. Clone your existing org.
    
    See [Clone a Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_clone.htm&type=5&language=en_US).
2. Make sure that the standard designer is turned on in the cloned org. See [Enable the Omnistudio Standard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_designer.htm&release=264.0.0&type=5 "The standard designer is available to new and existing users by default, depending on the Omnistudio license and version in your Salesforce org. If necessary, you can switch to the managed package designer. However, if you switch to the managed package designer, you can't edit components that are created or modified using the standard designer.").
3. Validate your workflows in the cloned org.
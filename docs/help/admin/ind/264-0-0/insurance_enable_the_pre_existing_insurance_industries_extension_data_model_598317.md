---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dfb29d4156d0544ec308ecd3f6fa90f0f03da7301fa749bec2830fc7aae9bcd
title: Enable or Disable the Insurance Industries Extension Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_enable_the_pre_existing_insurance_industries_extension_data_model_598317.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_enable_the_pre_existing_insurance_industries_extension_data_model_598317.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df8fe30c57c31666e3e2db8529b6f27b4f480579d0808bb85cc8666cedcae4c6
description: When you install or upgrade to the Insurance managed package and the Insurance Industries Extension package, the Insurance Policy core object model is automatically enabled. But if you're upgrading and you're not prepared to use the Insurance Policy core object model yet, use a custom setting to disable the use of the core object model until you're ready to make the switch.
products:
  - Insurance
release: "264"
---
# Enable or Disable the Insurance Industries Extension Data Model

When you install or upgrade to the Insurance managed package and the Insurance Industries Extension package, the Insurance Policy core object model is automatically enabled. But if you're upgrading and you're not prepared to use the Insurance Policy core object model yet, use a custom setting to disable the use of the core object model until you're ready to make the switch.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note You must have a **Salesforce FSC** license, a **Policy Administration** license, and a **Claims Management** license for the Insurance Policy core object model to enable automatically when you install or upgrade. In addition, Financial Services Cloud orgs must have the Insurance Contract and Enroll add-on license, and Health Cloud orgs must have the Benefits Sales & Administration - Group add-on license.

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Click **I** in the alphabet menu:
    
    ![Custom Settings list with "I" index letter highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/i_custom_setting_filter.png)
3. Next to `Insurance Configuration Setup`, click **Manage**.
4. Next to `useVlocityPolicyModel`, click **Edit**.
5. For **Setup Value**:
    
    - To use the Insurance Policy core object model, enter False or false. This is the default value.
    - To use the Asset data model, enter True or true. This is the recommended setting if you upgrade from an earlier release and you're not prepared to move to the Insurance Policy core object model yet.
6. Click **Save**.
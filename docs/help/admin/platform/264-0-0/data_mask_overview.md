---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 585773964083a8312d4e246b4d607d7d581c93e0ad63af3eac23e78d1323ace3
title: Secure Your Sandbox Data with Salesforce Data Mask (Legacy)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed51164354bb10bf3d2ab39c46b8f564098afdd8be84491a5d6681a3fb076953
description: The Data Mask managed package is the legacy version of Salesforce's data masking solution. Salesforce ends service for the Data Mask managed package on December 31, 2026.
products:
  - Salesforce Platform
release: "264"
---
# Secure Your Sandbox Data with Salesforce Data Mask (Legacy)

The Data Mask managed package is the legacy version of Salesforce's data masking solution. Salesforce ends service for the Data Mask managed package on December 31, 2026.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_important.png)

Important The Data Mask managed package reaches end of service on December 31, 2026. After this date, Salesforce no longer supports the Data Mask managed package. To continue protecting your sandbox data, start working with [Data Mask & Seed](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed.htm&type=5&language=en_US) before December 31, 2026.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask managed package (Legacy) add-on license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note This content relates to the Data Mask managed package. Read about Accelerate and Anonymize in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

The Data Mask managed package uses platform-native obfuscation technology to mask sensitive data in any full or partial sandboxes. When you mask sandbox data, you can’t unmask it. This irreversible process ensures that the data isn’t replicated in a readable or recognizable way into another environment. Your production data remains unaffected, so if you change your mind, you can always refresh the data from production and create a sandbox org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note Many Salesforce products mask data in different ways to help keep your data secure and compliant. The Data Mask managed package uses platform-native obfuscation technology to mask sensitive data in full or partial sandboxes.[Data Masking](https://help.salesforce.com/articleView?id=generative_ai_mask_data.htm&language=en_US) masks select sensitive data types (such as PII or PCI) included in AI prompts in production orgs.

You can configure four different levels of masking, depending on the sensitivity of the data.

- Replace private data in your sandboxes with random characters.
- Replace private data with similarly mapped words.
- Replace private data using pattern-based masking.
- Delete sensitive data.

- **[Data Mask Considerations](https://help.salesforce.com/s/articleView?id=platform.data_mask_considerations.htm&release=264.0.0&type=5)**  
    When running Data Mask in your sandbox, it’s important to understand how rules and records are handled.
- **[Supported Data Mask Types](https://help.salesforce.com/s/articleView?id=platform.data_mask_masking_types.htm&release=264.0.0&type=5)**  
    Data masking types are supported on these objects.
- **[Understand How Different Masking Types Work](https://help.salesforce.com/s/articleView?id=platform.data_mask_understand_masking_types.htm&release=264.0.0&type=5)**  
    Data Mask uses different levels or types of masking to help keep your sensitive production data private in a sandbox. For example, you can replace sensitive data in your sandboxes with random characters or similarly mapped words, or eliminate it.
- **[Data Mask Best Practices](https://help.salesforce.com/s/articleView?id=platform.data_mask_recommended_data.htm&release=264.0.0&type=5)**  
    We recommend that you mask fields that typically contain personally identifiable information (PII) or other sensitive data. These fields are a good place to start.
- **[Install the Managed Package in a Production Org](https://help.salesforce.com/s/articleView?id=platform.data_mask_install.htm&release=264.0.0&type=5)**  
    Data Mask is a managed package that you install in your production org. You can run the masking process from any new sandbox created from the production org. To install and use Data Mask, you must enable certain features in your production org and specify user permissions. After you install the package, Salesforce automatically upgrades it with new features and bug fixes. Data Mask currently supports API version 50.0.
- **[Create or Edit a Data Mask Configuration](https://help.salesforce.com/s/articleView?id=platform.data_mask_create_masking_config.htm&release=264.0.0&type=5)**  
    You can configure the masking process in one of two ways. Configure it in production, then when a sandbox is created or refreshed, the configuration appears in the sandbox. Or, configure the masking process in an existing sandbox.
- **[Create Custom Libraries](https://help.salesforce.com/s/articleView?id=platform.data_mask_create_custom_libraries.htm&release=264.0.0&type=5)**  
    Create a custom library that’s separate from the predefined Data Mask libraries. Custom libraries can contain any string value, such as long text, integers, and non-English characters.
- **[Run a Data Mask Job](https://help.salesforce.com/s/articleView?id=platform.data_mask_manual_run.htm&release=264.0.0&type=5)**  
    While the Data Mask package can be installed and configured in your production org, data masking jobs only run in sandbox orgs. That way, the data in the production org isn’t accidentally masked. When the configuration is complete, you can mask your sandbox data. Run the mask each time you want to replace or delete the data in your sandbox. Or, set the mask to automatically run each time you refresh your sandbox.
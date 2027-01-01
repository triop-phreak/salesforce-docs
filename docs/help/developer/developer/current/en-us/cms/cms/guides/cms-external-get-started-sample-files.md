---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 875733ce2b1c2f04751805d9ace9f6253207fea9e91f81952618c3de65645a22
title: Configure a Content Selector Using Sample Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-external-get-started-sample-files.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-external-get-started-sample-files.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: defafc62c4f05df7d8fedfb5f0eeedfa36c1e647a53c4e25b21a0bbb13c63f0b
products:
  - Salesforce CMS
---
# Configure a Content Selector Using Sample Files

The quickest way to configure a selector for an external content source is to use the sample files provided in the [Sample-DAM-Package repository](https://github.com/salesforce-experiencecloud/Sample-DAM-Package).

The repository contains a sample external content provider integration for Salesforce. It demonstrates how to create and manage provider instances and select assets using Lightning web components and Apex.

The main components in the repository include:

- Lightning Web Components
  - `lwc/damProviderInstanceForm`: A simple form to create a `DAM_Provider_Instance_Request__c` record.
  - `lwc/damProviderInstanceDelete`: A UI to delete a provider instance.
  - `lwc/unsplashImagePicker`: A content selector UI for Unsplash images.
- Apex
  - `DamProviderInstanceAction`, `DamProviderInstanceAdmin`: Server-side logic for instance creation and deletion.
  - `MyUnsplashAssetsController`: A server-side helper for Unsplash integration.
  - `DamProviderInstanceTrigger`: A trigger supporting lifecycle operations.
- Metadata
  - Custom object: `DAM_Provider_Instance_Request__c` and fields
  - Tabs for form and delete pages
  - CSP trusted sites for Unsplash endpoints
  - Provider metadata under `dgtAssetMgmtProviders` and component registration in `dgtAssetMgmtPrvdLghtCpnts`.

For detailed instructions on how to use the sample files, [see the readme file](https://github.com/salesforce-experiencecloud/Sample-DAM-Package/blob/main/README.md) included in the repository.

**important:** The sample app is for educational purposes only, and lacks production-grade error handling, robust validation, and security reviews. Ensure that you review and adapt the sample as required before use in a production org.

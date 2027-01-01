---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac1718512f7d139cb62451b32d909b402ddf3659d349a7ac4eb74fbc81ffee9b
title: Review the Resume Upload Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_configure_resume_upload_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_configure_resume_upload_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20299ec7e81af7ed4ab44e7b335d4bb72f50355521d8fed0e7035b1659784979
description: The RecruitmentResumeUploadContainer FlexCard is preconfigured with the required attributes already set. Review the attributes, and clone the FlexCard only if you want to use a different document schema or document type.
products:
  - Public Sector
release: "264"
---
# Review the Resume Upload Component

The RecruitmentResumeUploadContainer FlexCard is preconfigured with the required attributes already set. Review the attributes, and clone the FlexCard only if you want to use a different document schema or document type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

1. From the App Launcher, find and open **FlexCards**.
2. Open the **RecruitmentResumeUploadContainer** FlexCard.
3. Select the **Custom LWC** element, and confirm that the attributes match the values in the table.

To use a different Document Schema Configuration or Document Type, clone the FlexCard, update the `idpConfigApiName` and `documentTypeApiName` attribute values on the Custom LWC element, and then activate your clone. You can't edit the standard FlexCard directly.
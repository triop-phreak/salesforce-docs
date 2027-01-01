---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03d3e58179cfce0a36b5dc8e0db094560f85d133f50305e5cccb5fbf0d6f43b3
title: Omnistudio Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68109bb7043808c3581503cf1f71801f2f1e374742ad7191eb32bb7dc999fe38
description: Enable settings applicable to the entire Omnistudio product suite from the Omnistudio Settings page in your org's Setup. For example, enable Omnistudio metadata API support from the Omnistudio Metadata setting.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Settings

Enable settings applicable to the entire Omnistudio product suite from the Omnistudio Settings page in your org's Setup. For example, enable Omnistudio metadata API support from the **Omnistudio Metadata** setting.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5823e36">
            <p style="margin-bottom:0;">Required Versions</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5823e36 ">
            <p style="margin-bottom:0;">Available beginning Spring '22 and later releases for customers on the
              standard object model.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_note.png)

Note Starting from Summer '25, if you enable the Omnistudio license that is bundled with Salesforce Industries licenses, the Omnistudio standard designer and standard runtime are available by default. Don't install the Omnistudio package.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_installation-264-0-0-production-enus/d5f1c58e-edc7-42c5-ab1f-5bf8b21f356e/images/icon_note.png)

Note If you use the Salesforce Industries Communications, Media, and Energy (CME) package: Before turning off the Managed Package Runtime setting, verify that the standard runtime supports each component you use. Check each component’s Omnistudio standard runtime certification status in [Communications, Media, and Energy (CME) Support for Omnistudio Standard Runtime](https://help.salesforce.com/s/articleView?id=ind.cme_support_for_omnistudio_standard_runtime.htm&type=5&language=en_US).

## Clean Metadata Deployment

Turn on the **Clean Metadata Deployment** setting to deploy Omnistudio components with the same tools and workflows you use for standard Salesforce metadata. This setting requires the standard runtime. After you turn it on, Salesforce recommends that you don't turn it off. See [Clean Metadata Deployment for Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_clean_metadata_deployment.htm&type=5&language=en_US).

- **[Enable Omnistudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&release=264.0.0&type=5)**  
    To deploy and retrieve Omnistudio standard objects with Salesforce Metadata API, enable the Omnistudio Metadata setting. Until you enable this setting, you can't use Metadata API to deploy Omnistudio components. Future enhancements will depend on this setting and completion of the migration. After this setting is enabled, Omnistudio checks for valid unique names and creates entries for existing components from the standard objects in the Omnistudio configuration tables. Also, for each new component, Omnistudio creates an entry in the Omnistudio configuration tables. Omnistudio Metadata supports OmniProcess (Omniscript and Integration Procedure), OmniDataTransform (Omnistudio Data Mapper), and OmniUiCard (Flexcard) standard objects. This setting doesn't apply to Omnistudio custom objects.
- **[Troubleshooting Errors After Enabling Omnistudio Metadata](https://help.salesforce.com/s/articleView?id=xcloud.os_metadata_setting_troubleshooting.htm&release=264.0.0&type=5)**  
    If you see an error after enabling the Omnistudio Metadata setting, check for invalid names for components, Omnistudio Data Mapper version numbers, and populated configuration tables.
- **[Disable the Managed Package Runtime and Deploy Custom Lightning Web Components](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&release=264.0.0&type=5)**  
    If you migrate from Omnistudio for Managed Packages to Omnistudio, disable the Managed Package Runtime setting. Before you disable this setting, ensure that all Flexcards and Omniscripts in use that are key to your business processes are supported in standard objects. If you add or edit an Omniscript or Flexcard after disabling this setting and use custom components to load these Omniscripts or Flexcards in Lightning App Builders and communities, the changes won’t be reflected unless you replace them with standard components. To update your existing Flexcards and Omniscripts in Lightning App Builders and communities without using the standard components, enable the Deploy Custom Lightning Web Components setting.
- **[Disable the Managed Package Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_disable_the_managed_package_designer.htm&release=264.0.0&type=5)**  
    To use the Omnistudio standard designer in your org, disable the Managed Package Designer setting.
- **[Omnistudio SLDS 2 Theme](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_about_slds_2.htm&release=264.0.0&type=5)**  
    Salesforce provides the Salesforce Lightning Design System (SLDS) as a theme that offers resources for building applications consistent with the Salesforce Lightning principles, design language, and best practices. Starting in Spring ‘25, Salesforce provides the SLDS 2 theme, which is the enhanced version of SLDS with updates to the CSS. With the introduction of the Omnistudio SLDS 2 theme, you can use the advantages of SLDS, SLDS 2, and its enhanced user experience (UI) to improve the UI of your Omnistudio applications at runtime. The Omnistudio SLDS 2 theme fully aligns with the standard SLDS and SLDS 2 theme in your Salesforce org.
- **[Enable Omnistudio Data Mapper Versioning](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_enable_dataraptor_versioning.htm&release=264.0.0&type=5)**  
    Manage different versions of your Data Mappers by enabling the Data Mapper Versioning setting. Enabling this feature activates existing standard Data Mappers as version 1 and prevents the editing of active components to ensure consistency. Your implementation automatically uses the active version of a referenced Data Mapper. By default, the Data Mapper Versioning setting is disabled.
- **[Enable Autogenerated Numbers](https://help.salesforce.com/s/articleView?id=xcloud.os_setting_enable_ogan.htm&release=264.0.0&type=5)**  
    To set up a numbering system and autogenerate numbers for various use cases, enable the Omni Global Auto Number setting on the Omnistudio Settings page.
- **[Enable Enhanced Runtime Performance of Components](https://help.salesforce.com/s/articleView?id=xcloud.os_setting_runtime_perf.htm&release=264.0.0&type=5)**  
    Improve component runtime performance by turning on Enhanced Runtime Performance on the Omnistudio Settings page. This setting ensures that Omnistudio communicates with the Salesforce Platform with in-platform capabilities instead of through Apex calls. It also allows Omnistudio components to be executed in user mode. User mode respects the access levels of the person performing an operation.
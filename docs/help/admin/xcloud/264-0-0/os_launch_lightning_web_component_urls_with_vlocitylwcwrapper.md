---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1face29dd56c4455300c3e93d34bb01a9243f5bb7e7a2dab8cd0aad9ff961ee0
title: Launch Lightning Web Component URLs with vlocityLWCWrapper (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launch_lightning_web_component_urls_with_vlocitylwcwrapper.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launch_lightning_web_component_urls_with_vlocitylwcwrapper.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32d920e7bd9b9695454d11688c6cc6cf5feea7202b1074a6be7ae15ab28ddc97
description: For the managed package runtime, add the vlocityLWCWrapper to make Lightning web components in a Lightning page URL addressable. Lightning web components are not URL addressable by default. The vlocityLWCWrapper wraps the Lightning web component in a URL addressable aura component.
products:
  - Omnistudio
release: "264"
---
# Launch Lightning Web Component URLs with vlocityLWCWrapper (Managed Package)

For the managed package runtime, add the vlocityLWCWrapper to make Lightning web components in a Lightning page URL addressable. Lightning web components are not URL addressable by default. The vlocityLWCWrapper wraps the Lightning web component in a URL addressable aura component.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d320507e46">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d320507e46 ">
              <p style="margin-bottom:0;">Available beginning with Vlocity Insurance and Health Summer '19 and
                Vlocity CME Fall '19.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To configure the URL to launch the LWC, perform the following tasks:
    
    1. Add the wrapper by copying the relative path in the example and replacing the **NS** variable with the namespace of the Vlocity package.
        
        ```
        lightning/cmp/NS__vlocityLWCWrapper?
        ```
    2. Target the component by adding c\_\_target= to the URL.
        
        ```
        lightning/cmp/NS__vlocityLWCWrapper?c__target=
        ```
    3. Set the URL to target the component by adding c: to indicate a component and add the component name without dashes using camelCase. For example, to add a component with the name **<c-demo-button>** use the syntax **c:demoButton**.
        
        ```
        lightning/cmp/NS__vlocityLWCWrapper?c__target=c:demoButton
        ```
    4. (Optional) When using the wrapper in a console app, add a Console Tab Icon and a Console Tab Label by setting the **c\_\_tabIcon** and **c\_\_tabLabel** parameters. The c\_\_tabIcon accepts an [SLDS Icon](https://www.lightningdesignsystem.com/icons/) , and c\_\_tabLabel accepts plain text. For example, **&c\_\_tabLabel=Custom Label&c\_\_tabIcon=standard:account** renders the console tab shown in this example image.
        
        ![LWC Console Tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lwc_consoletab.png)
    5. (Optional) Assign additional attributes by passing parameters that match the attribute names. Parameters must use the **c\_\_** prefix.
        
        Example Button Component Code:
        
        ```
        <c-button label=”Dynamically Generated” variant=”outline-brand”</c-button>
        ```
        
        Example Button Component as a URL addressable component:
        
        ```
        lightning/cmp/NS__vlocityLWCWrapper?c__target=c:button&c__label=Dynamically Generated&c__variant=outline-brand
        ```
        
        Example Image:
        
        ![LWC Attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lwc_attributes.png)
2. To launch an LWC from a Layout action, perform the following tasks:
    
    1. From **Setup**, enter Object Manager into the **Quick Find** search.
    2. Select an Object, and click **Buttons, Links, and Actions**.
    3. Click **New Button or Link**.
    4. Set **Display Type** to **Detail Page Button**.
    5. Set **Content Source** to **URL**.
    6. In the URL value, add a vlocityLWCWrapper URL.
        
        ```
        lightning/cmp/NS__vlocityLWCWrapper?c__target=c:demoButton
        ```
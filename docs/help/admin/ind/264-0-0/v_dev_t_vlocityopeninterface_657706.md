---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ceba418bb4e075351c8a06703887b84c523db3def790b57994f5edbc81f4349
title: VlocityOpenInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_vlocityopeninterface_657706.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_vlocityopeninterface_657706.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ad2924b2a3889ccf8197059195e902004f14231916cd3b1aff4809df42ea8bb
description: The VlocityOpenInterface is a general-purpose interface class upon which you can create implementations across application domains, including pricing, merge, and so on. Using the VlocityOpenInterface, all implementation and method names are data-driven. You can add new delegates without breaking interfaces or requiring upgrades. You can delegate reuse and extend the interface.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# VlocityOpenInterface

The VlocityOpenInterface is a general-purpose interface class upon which you can create implementations across application domains, including pricing, merge, and so on. Using the VlocityOpenInterface, all implementation and method names are data-driven. You can add new delegates without breaking interfaces or requiring upgrades. You can delegate reuse and extend the interface.

**VlocityOpenInterface Model**

![VlocityOpenInterface Model diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/vlocityopeninterface.jpg)

**Type**

Loosely typed

**Triggered When**

See individual implementations.

**Called In**

See individual implementations.

**Signatures**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Information in the Signatures table is subject to change.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218652e97">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218652e103">
            <p style="margin-bottom:0;">Implementation</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218652e109">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e97 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e103 ">
            <p>
              CPQSubmitFlowImplementationCPQSubmitFlowImplementation
            </p>
            <p style="margin-bottom:0;">
              DefaultCPQSubmitFlowImplementationDefaultCPQSubmitFlowImplementation
            </p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e109 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean cpqSubmit(Map inp, Map outp)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e97 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e103 ">
            <p>
              CPQSubmitFlowImplementationCPQSubmitFlowImplementation
            </p>
            <p style="margin-bottom:0;">
              DefaultCPQSubmitFlowImplementationDefaultCPQSubmitFlowImplementation
            </p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e109 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073491166"><a name="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073491166"><!-- --></a><code class="nolang">Boolean invokeMethod(String methodName, Map input, Map output, Map options)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e97 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e103 ">
            <p>
              DefaultPricebookDefaultImplementationDefaultPricebookDefaultImplementation
            </p>
            <p style="margin-bottom:0;">
              CustomPricingPlanStepImplementationCustomPricingPlanStepImplementation
            </p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e109 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073495796"><a name="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073495796"><!-- --></a><code class="nolang">Boolean invokeMethod(String methodName, Map input, Map output, Map options)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e97 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e103 ">
            <p>
              EligibilityFlowOpenImplementationEligibilityFlowOpenImplementation
            </p>
            <p style="margin-bottom:0;">
              EligibilityMatrixFlowImplementationEligibilityMatrixFlowImplementation
            </p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e109 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073512284"><a name="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073512284"><!-- --></a><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outputMap, Map options)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e97 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e103 ">
            <p>
              PricingMatrixCalculationService
            </p>
            <p>
              XLIBatchValidationConfiguration
            </p>
            <p>
              XLIBatchValidationNotificationXLIBatchValidationNotification
            </p>
            <p>
              XLIConfigurationValidationServiceXLIConfigurationValidationService
            </p>
            <p>
              XLIEligibilityValidationServiceXLIEligibilityValidationService
            </p>
            <p>
              XLIMergeServiceXLIMergeService
            </p>
            <p style="margin-bottom:0;">
              XLIPricingValidationServiceXLIPricingValidationService
            </p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e109 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073519480"><a name="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073519480"><!-- --></a><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outMap, Map options)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e97 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e103 ">
            <p>
              ProductRelationshipValidationImplProductRelationshipValidationImpl
            </p>
            <p style="margin-bottom:0;">
              XLIAvailabilityValidationServiceXLIAvailabilityValidationService
            </p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e109 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073529886"><a name="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073529886"><!-- --></a><code class="nolang">static void validateLineItems(List itemsList)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e97 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e103 ">
            <p style="margin-bottom:0;">
              XLIMergeServiceXLIMergeService
            </p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e109 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073537356"><a name="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073537356"><!-- --></a><code class="nolang">void invokeMergeHandler(String mergeMode, Map input, Map output, Map options)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e97 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e103 ">
            <p style="margin-bottom:0;">
              XLIMergeServiceXLIMergeService
            </p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e109 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073543642"><a name="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073543642"><!-- --></a><code class="nolang">Boolean mergeFromParent(Map input, Map output, Map options)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e97 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e103 ">
            <p style="margin-bottom:0;">
              XLIMergeServiceXLIMergeService
            </p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e109 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073551116"><a name="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073551116"><!-- --></a><code class="nolang">Boolean mergeItemsToRoot(Map input, Map output, Map options)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e97 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e103 ">
            <p style="margin-bottom:0;">
              XLIMergeServiceXLIMergeService
            </p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e109 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073556628"><a name="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073556628"><!-- --></a><code class="nolang">Boolean mergeItems(List srcListArg, List tgtListArg, Boolean ignoreParentLinkedFlg)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e97 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e103 ">
            <p style="margin-bottom:0;">
              XLIMergeServiceXLIMergeService
            </p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e109 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073564488"><a name="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073564488"><!-- --></a><code class="nolang">Boolean mergeRootsInParent(Map input, Map output, Map options)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e97 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e103 ">
            <p style="margin-bottom:0;">
              XLIMergeServiceXLIMergeService
            </p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e109 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073570366"><a name="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073570366"><!-- --></a><code class="nolang">Boolean mergeRoots(Map input, Map output, Map options)</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e97 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e103 ">
            <p style="margin-bottom:0;">
              XLIMergeServiceXLIMergeService
            </p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d218652e109 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073577838"><a name="v_dev_t_vlocityopeninterface_657706__uuid-a0995af8-52d6-0915-e1b8-25d4b0b82fdd_programlisting-idm263116073577838"><!-- --></a><code class="nolang">static void renumber(Id parentIdVal, Id rootItemId, String parentLookup, String filterQ, Boolean forceRenumber)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementations**

- DefaultCPQSubmitFlowImplementationDefaultCPQSubmitFlowImplementation provides sample code that does not invoke the actual CPQ flow.
- DefaultPricebookDefaultImplementationDefaultPricebookDefaultImplementation defines a default price book ID according to specific logic.
- The XLIBatchValidationConfiguration implementation configures the batch validation process. It defines the object to validate—Opportunity, Order, or Quote; where to get the data; which validation services to use; and which merge service to execute after validation.
- The XLIBatchValidationNotificationXLIBatchValidationNotification implementation sends an email message with the validation results to the user who executed the batch validation process.

**Other Implementations**

- The ConfigRuleHandler implementation is an internal service class that handles product relationships, which are triggered by Rules.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    The ConfigRuleHandler implementation is not documented because it is an internal service class.
- CPQSubmitFlowImplementationCPQSubmitFlowImplementation uses CPQSubmitFlow, which executes a CPQSubmitAction that creates a quote, order, or asset based on the input object ID and action.
- EligibilityFlowOpenImplementationEligibilityFlowOpenImplementation uses the Eligibility Rules flow, which executes defined eligibility rules.
- EligibilityMatrixFlowImplementationEligibilityMatrixFlowImplementation calls the Eligibility Matrix flow, which executes defined eligibility rules.
- The EntityFilterSupportEntityFilterSupport implementation is a service implementation used to run a set of filters against a set of objects.
- The OfferingRuleHandler implementation is an internal service class that handles offering procedures triggered by rules.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    The OfferingRuleHandler implementation is not documented because it is an internal service class.
- The PricingCalculationMergeInputService is an internal implementation called by the pricing calculation service.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    The PricingCalculationMergeInputService implementation is not documented because it is an internal implementation.
- The PricingCalculationPostProcessExample implementation is an example class.
- The PricingCalculationPreProcessExample implementation is an example class.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    PricingCalculationPostProcessExample and PricingCalculationPreProcessExample are not documented because they are example classes.
- The PricingCalculationServiceFlowImpl implementation is an internal-only implementation that supports rules.
- The PricingInitializationPricingInitialization implementation is a wrapper class to call the default pricing implementation through the custom action in flows.
- The PricingMatrixCalculationService implementation invokes calculation procedures. This is the default service used in OmniScript for calculation actions.
- The PricingRuleHandler implementation is an internal service class that handles the pricing procedures that are specified in rules.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    The PricingRuleHandler implementation is not documented because it is an internal service class.
- The ProductRelationshipValidationImplProductRelationshipValidationImpl implementation (deprecated) checks for required or excluded products when a product is added to the cart.
- The RuleSupportRuleSupport implementation is a service implementation that runs a set of rules against a set of objects, which are defined in the flowMap.
- The XLIAvailabilityValidationServiceXLIAvailabilityValidationService implementation invokes availability rules to validate opportunity, order, and quote input.
- TheXLIBatchValidationConfiguration implementation invokes compatibility rules to validate opportunity, order, and quote input.
- The XLIEligibilityValidationServiceXLIEligibilityValidationService implementation invokes eligibility rules to validate opportunity, order, and quote input.
- The XLIMergeServiceXLIMergeService implementation merges opportunity, order, and quote line items. It supports mergeRoots, mergeItemsToRoot, mergeFromParent, and mergeRootsInParent.
- The XLIPricingValidationServiceXLIPricingValidationService invokes pricing rules to validate opportunity, order, and quote input.

**Parameters**

See individual implementations.

**Canonical VlocityOpenInterface**

```
/*
*   Single Generic Interface/method, which is similar to a method table
*/
global interface VlocityOpenInterface {
 public Boolean InvokeMethod(
  String methodName,
  Map<String,Object> input,
  Map<String,Object> output,
  Map<String,Object> options);
}
```

**Sample Implementation**

```
public with sharing class DefaultCustomerDetailsImplementation implements VlocityOpenInterface {
   public Boolean InvokeMethod(
      String methodName,
      Map<String,Object> input,
      Map<String,Object> output,
      Map<String,Object> options) {
      if (methodName.isEquals('getCustomerBalance') {
         // Delegated to another method or a helper class
         return getCustomerBalance(input, output, options);
      } else if (methodName.isEquals('getBillingUsage') {
         return BillingService.getBillingUsage(input, output, options);
         }
      }
   public Boolean getCustomerBalance(input,
      Map<String,Object> output,
      Map<String,Object> options); {
      ...
   }
```
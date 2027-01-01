---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c7f8f1b6b1cb3d1f2625e318ffee001c3785d31371d86fa0d6fbf69925c1cc7
title: InteractionWrapper Lightning Web Component ReadMe (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_interactionwrapper_lightning_web_component_readme.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_interactionwrapper_lightning_web_component_readme.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f62b17b6d84a7964b2128cdc6a291f9b8ea4058e4939d6ba599a1a9d1bc7fe68
description: For the managed package runtime, this page contains the InteractionWrapper LWC ReadMe for each Vlocity release.
products:
  - Omnistudio
release: "264"
---
# InteractionWrapper Lightning Web Component ReadMe (Managed Package)

For the managed package runtime, this page contains the InteractionWrapper LWC ReadMe for each Vlocity release.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Vlocity Insurance and Health Summer '20

The _InteractionWrapper Lightning Web Component_ is a wrapper component for the customer interaction and power launcher. Use inside a record page to see all the interactions for that customer and trigger any related actions. The _InteractionWrapper LWC_ supports custom labels.

## Available c-interaction-wrapper Attributes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e68">
              <p style="margin-bottom:0;">Attribute</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e74">
              <p style="margin-bottom:0;">Value</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e80">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e86">
              <p style="margin-bottom:0;">Required</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e92">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e68 ">
              <p style="margin-bottom:0;">recordId</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e74 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e80 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e86 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e92 ">
              <p style="margin-bottom:0;">Automatically fetches from record page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e68 ">
              <p style="margin-bottom:0;">theme</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e74 ">
              <p style="margin-bottom:0;">slds, nds (Default: slds)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e80 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e86 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e92 ">
              <p style="margin-bottom:0;">Sets the theme to use. NDS theme not implemented yet</p>
            </td>

          </tr>
        </tbody>
      </table>

## Available c-interaction-wrapper Design Time Attributes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e178">
              <p style="margin-bottom:0;">Attribute</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e184">
              <p style="margin-bottom:0;">Value</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e190">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e196">
              <p style="margin-bottom:0;">Required</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e202">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e178 ">
              <p style="margin-bottom:0;">Create Interaction</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e184 ">
              <p style="margin-bottom:0;">true, false (Default:false)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e190 ">
              <p style="margin-bottom:0;">Boolean</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e196 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e202 ">
              <p style="margin-bottom:0;">When set to true uses the configured Create Interaction Integration Procedure and create interaction object</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e178 ">
              <p style="margin-bottom:0;">Create Interaction IP</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e184 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e190 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e196 ">
              <p style="margin-bottom:0;">yes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e202 ">
              <p style="margin-bottom:0;">If Create Interaction is set to true, this field if required to configure the Integration Procedure to create the interaction</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e178 ">
              <p style="margin-bottom:0;">Create Topic IP</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e184 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e190 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e196 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e202 ">
              <p style="margin-bottom:0;">Cretaes interaction topic when triggerd. Triggering mechanism explained below.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create Interaction IP

When Create Interaction flag is set to true, on page load, the wrapper automatically calls the IP configured on the `Create Interaction IP` with the input data below.

```
{
  recordId: this.recordId, //recordId of the sObject
  verificationdate: Date.now(),
  verifiedby: username //logged in username
}
```

## Pubsub Listener

When the `Create Interaction` flag is set to true, on page load, the wrapper automatically creates a unique channel `addInteractionTopic:<recordId>` with eventName `trackInteraction` which other components on the page can trigger this event to track the interaction and create interaction topic.

## Example on How to Trigger trackInteraction

This can be configured using the `Action Component` on `Flex Card Designer`

```
pubsub.fire('addInteractionTopic:<recordId>', 'trackInteraction', {
  name : "", // Name of the sObject
  label: "", //label of the field
  value: "", //value of the field
  contextId : "" //Id of the sObject
});
```

## Create Topic IP

When Create Interaction flag is set to true, on page load the wrapper automatically adds a pubsub listener and when we trigger if `Create Topic IP` is pointer to an Integration Procedure. It gets called with input data below.

OOTB Integration Procedure: `Interaction_handleInteractionFieldClick`

Default required fields. All the fields sent through the Pubsub Event are passed to the `Create Topic IP`.

`Create Interaction IP` depends on the `Create Interaction` Flag and also `Create Topic IP` depends on both `Create Interaction` Flag and the pubsub listener.

```
{
  accountId: this.recordId, //recordId of the page, mostly account
  name: data.name, //Name that was send through the pubsub event
  contextId: data.contextId, //Id that was send through the pubsub event
  interactionId: this.interactionId // The created interaction Id
}
```

## Available Custom Labels

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e409">
              <p style="margin-bottom:0;">Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e415">
              <p style="margin-bottom:0;">ApiName</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e421">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e409 ">
              <p style="margin-bottom:0;">Call</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e415 ">
              <p style="margin-bottom:0;">cmpCall</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e421 ">
              <p style="margin-bottom:0;">Assistive text for the call icon.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e409 ">
              <p style="margin-bottom:0;">Refresh</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e415 ">
              <p style="margin-bottom:0;">cmpRefresh</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e421 ">
              <p style="margin-bottom:0;">Assistive text for the refresh icon visible after clicking the call icon.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e409 ">
              <p style="margin-bottom:0;">Viewed</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e415 ">
              <p style="margin-bottom:0;">cmpViewed</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e421 ">
              <p style="margin-bottom:0;">Assistive text for icons in the <code>Tasks Performed</code> list.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e409 ">
              <p style="margin-bottom:0;">Viewed as</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e415 ">
              <p style="margin-bottom:0;">cmpViewedAs</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e421 ">
              <p style="margin-bottom:0;">Label for tasks viewed in the <code>Tasks Performed</code> list.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e409 ">
              <p style="margin-bottom:0;">Tasks Performed</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e415 ">
              <p style="margin-bottom:0;">cmpTasksPerf</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e421 ">
              <p style="margin-bottom:0;">Label for the lists of tasks performed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e409 ">
              <p style="margin-bottom:0;">Action</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e415 ">
              <p style="margin-bottom:0;">cmpAction</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e421 ">
              <p style="margin-bottom:0;">Label for action type tasks in the <code>Tasks Performed</code> list.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e409 ">
              <p style="margin-bottom:0;">Cancel</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e415 ">
              <p style="margin-bottom:0;">Cancel</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e421 ">
              <p style="margin-bottom:0;">Label for button to cancel interaction.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e409 ">
              <p style="margin-bottom:0;">Summary (Optional)</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e415 ">
              <p style="margin-bottom:0;">cmpSummary</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e421 ">
              <p style="margin-bottom:0;">Label for the interaction summary textarea field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e409 ">
              <p style="margin-bottom:0;">Submit &amp; End Call</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e415 ">
              <p style="margin-bottom:0;">SubmitAndEndCall</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e421 ">
              <p style="margin-bottom:0;">Label for the interaction submit button.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e409 ">
              <p style="margin-bottom:0;">Resume Interaction</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e415 ">
              <p style="margin-bottom:0;">ResumeInteraction</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e421 ">
              <p style="margin-bottom:0;">Label for the interaction resume button.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Vlocity Insurance and Health Spring '20

The _InteractionWrapper Lightning Web Component_ is a wrapper component for the customer interaction and power launcher. Use inside a customer interaction record page to see all the interactions for that customer and trigger any related actions. The _InteractionWrapper LWC_ supports custom labels.

## Available c-interaction-wrapper Attributes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e688">
              <p style="margin-bottom:0;">Attribute</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e694">
              <p style="margin-bottom:0;">Value</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e700">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e706">
              <p style="margin-bottom:0;">Required</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e712">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e688 ">
              <p style="margin-bottom:0;">recordId</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e694 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e700 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e706 ">
              <p style="margin-bottom:0;">yes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e712 ">
              <p style="margin-bottom:0;">Specifes the Id of the record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e688 ">
              <p style="margin-bottom:0;">theme</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e694 ">
              <p style="margin-bottom:0;">slds, nds (Default: slds)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e700 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e706 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e712 ">
              <p style="margin-bottom:0;">Sets the theme to use.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example c-interaction-wrapper Component

```
<c-interaction-wrapper
  record-id="001f400000Odl3cAAB"
  theme="slds"
>
</c-interaction-wrapper>
```

## Available Custom Labels

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e810">
              <p style="margin-bottom:0;">Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e816">
              <p style="margin-bottom:0;">ApiName</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e822">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e810 ">
              <p style="margin-bottom:0;">Call</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e816 ">
              <p style="margin-bottom:0;">cmpCall</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e822 ">
              <p style="margin-bottom:0;">Assistive text for the call icon.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e810 ">
              <p style="margin-bottom:0;">Refresh</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e816 ">
              <p style="margin-bottom:0;">cmpRefresh</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e822 ">
              <p style="margin-bottom:0;">Assistive text for the refresh icon visible after clicking the call icon.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e810 ">
              <p style="margin-bottom:0;">Viewed</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e816 ">
              <p style="margin-bottom:0;">cmpViewed</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e822 ">
              <p style="margin-bottom:0;">Assistive text for icons in the <code>Tasks Performed</code> list.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e810 ">
              <p style="margin-bottom:0;">Viewed as</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e816 ">
              <p style="margin-bottom:0;">cmpViewedAs</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e822 ">
              <p style="margin-bottom:0;">Label for tasks viewed in the <code>Tasks Performed</code> list.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e810 ">
              <p style="margin-bottom:0;">Tasks Performed</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e816 ">
              <p style="margin-bottom:0;">cmpTasksPerf</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e822 ">
              <p style="margin-bottom:0;">Label for the lists of tasks performed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e810 ">
              <p style="margin-bottom:0;">Action</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e816 ">
              <p style="margin-bottom:0;">cmpAction</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e822 ">
              <p style="margin-bottom:0;">Label for action type tasks in the <code>Tasks Performed</code> list.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e810 ">
              <p style="margin-bottom:0;">Cancel</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e816 ">
              <p style="margin-bottom:0;">Cancel</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e822 ">
              <p style="margin-bottom:0;">Label for button to cancel interaction.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e810 ">
              <p style="margin-bottom:0;">Summary (Optional)</p>
            </td>

            <td data-label="ApiName" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e816 ">
              <p style="margin-bottom:0;">cmpSummary</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e822 ">
              <p style="margin-bottom:0;">Label for the interaction summary textarea field.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Vlocity Insurance and Health Winter '20 and Vlocity CME Spring '20

The _InteractionWrapper Lightning Web Component_ is a wrapper component for a customer interaction and the Power Launcher. The component is used inside a customer interaction records page to see all interactions with a customer and perform any actions related to the interaction.

## Available c-interaction-wrapper Attributes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e1044">
              <p style="margin-bottom:0;">Attribute</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e1050">
              <p style="margin-bottom:0;">Value</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e1056">
              <p style="margin-bottom:0;">Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e1062">
              <p style="margin-bottom:0;">Required</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d267964e1068">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e1044 ">
              <p style="margin-bottom:0;">recordId</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e1050 ">&nbsp;</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e1056 ">
              <p style="margin-bottom:0;">number</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e1062 ">
              <p style="margin-bottom:0;">yes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e1068 ">
              <p style="margin-bottom:0;">Sets the ID of the record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e1044 ">
              <p style="margin-bottom:0;">theme</p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e1050 ">
              <p style="margin-bottom:0;">slds, nds (Default: slds)</p>
            </td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e1056 ">
              <p style="margin-bottom:0;">string</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e1062 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d267964e1068 ">
              <p style="margin-bottom:0;">Sets the theme for the layout of the component.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example c-interaction-wrapper Component

```
<c-interaction-wrapper
  recordId=1
  theme="slds"
>
</c-interaction-wrapper>
```
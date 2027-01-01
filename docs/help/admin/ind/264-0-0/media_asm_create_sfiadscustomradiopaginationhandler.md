---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 007287676283b649a080b6058bad2f1b4d14760443e92ea4a7c2c794710b6f88
title: Create the sfiAdsCustomRadioPaginationHandler Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_sfiadscustomradiopaginationhandler.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_sfiadscustomradiopaginationhandler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bbbde7672c8d8ccb5d05a2729f2538c9f6f1cc54c208c001b84d667947230b2
description: The sfiAdsCustomRadioPaginationHandler Lightning Web Component is an extension to the existing sfiAdsRadioPaginationHandler Lightning Web Component. Add your CSS-related updates to sfiAdsCustomRadioPaginationHandler.
products:
  - Media
release: "264"
---
# Create the sfiAdsCustomRadioPaginationHandler Lightning Web Component

The sfiAdsCustomRadioPaginationHandler Lightning Web Component is an extension to the existing sfiAdsRadioPaginationHandler Lightning Web Component. Add your CSS-related updates to sfiAdsCustomRadioPaginationHandler.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17812e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17812e53 ">To create, read, update, and delete Omnistudio components:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17812e53 ">OmniStudio Admin</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **LWC Designer**.
2. Add a new Lightning Web Component, and add these details under Extend.
    
    - Enter LWC name: sfiAdsCustomRadioPaginationHandler
    - Select a LWC: sfiAdsCustomRadioPagiantionHandler
    - Include HTML: Select this option.
3. Create the Lightning Web Component.
4. In Editor, add the content for these files:
    
    - sfiAdsCustomRadioPaginationHandler.js
    - sfiAdsCustomRadioPaginationHandler.html
    - sfiAdsCustomRadioPaginationHandler.js-meta.xml
    
    Here's a sample sfiAdsCustomRadioPaginationHandler.js file.
    
    ```
    Import SfiAdsRadioPaginationHandler from 'vlocity_cmt/sfiAdsRadioPaginationHandler';
    import pubsub from 'vlocity_cmt/pubsub';
    import { getDataHandler } from "vlocity_cmt/utility";
    import template from './sfiAdsCustomRadioPaginationHandler.html';
    export default class SfiAdsCustomRadioPaginationHandler extends SfiAdsRadioPaginationHandler {
    	checkAvailability() {
    		const input = { AdQuoteId: this.adQuoteId };
    		const requestData = {
    			type: "integrationprocedure",
    			value: {
    				ipMethod: "sfiAds_BulkCheckAvailability",
    				inputMap: JSON.stringify(input),
    				optionsMap: {}
    			}
    		};
    		getDataHandler(JSON.stringify(requestData))
    			.then((_response) => {
    				const response = JSON.parse(_response).IPResult;
    				pubsub.fire("sfiAds_applySpotStyles_" + this.mediaType, "result", { data: response.response });
    			})
    			.catch((error) => {
    				console.log(error);
    			});
    	}
    	
    	render() {
    		return template;
    	}
    }
    ```
    
    Here's a sample sfiAdsCustomRadioPaginationHandler.html file.
    
    ```
    <template>
    	<lightning-spinner
    		alternative-text="Loading"
    		variant="brand"
    		size="large"
    		if:true={showPageLoader}
    		aria-label="Loading"
    	></lightning-spinner>
    	<div class="slds-is-relative ads-linear-handler ">
    		<div class="position-absolute slds-grid slds-wrap">
    			<div class="slds-float_left slds-dl--horizontal">
    				<lightning-combobox
    					class="slds-p-right_xx-small"
    					name="planType"
    					label="Plan Type"
    					value={planTypevalue}
    					placeholder="Select planType"
    					options={planTypeOptions}
    					onchange={handlePlanType}
    					disabled={isPlanTypeDisabled}
    					tabindex="0"
    					aria-label="Select plantype"
    				></lightning-combobox>
    				<lightning-combobox
    					if:true={showCalendartype}
    					name="calendarType"
    					label="Calendar Type"
    					value={calendarTypevalue}
    					placeholder="Select calendarType"
    					options={calendarTypeOptions}
    					onchange={handleCalendarType}
    					tabindex="-1"
    					disabled={isPlanTypeDisabled}
    					aria-label="Select calendartype"
    				></lightning-combobox>
    			</div>
    			<lightning-button
    				if:true={showCalendartype}
    				variant="neutral"
    				label={customLabels.sfiAdsRadioAutoPopulate}
    				onclick={showRefreshConfirmationModal}
    				class="slds-m-right_x-small slds-float_right ads-button-refresh"
    			>
    			</lightning-button>
    			<lightning-button
    				if:true={showCalendartype}
    				variant="neutral"
    				label="Check Availability"
    				onclick={checkAvailability}
    				class="slds-m-right_x-small slds-float_right ads-button-refresh"
    			>
    			</lightning-button>
    		</div>
    	</div>
    	<section
    		role="dialog"
    		tabindex="-1"
    		aria-modal="true"
    		aria-labelledby="confirmation-modal"
    		class="slds-modal slds-fade-in-open"
    		if:true={showConfirmationModal}
    	>
    		<div class="slds-modal__container">
    			<div class={confirmationModalData.headerClass}>
    				<h1
    					id="modal-heading"
    					class="slds-modal__title slds-hyphenate"
    				>
    					{confirmationModalData.header}
    				</h1>
    			</div>
    			<div
    				class="slds-modal__content slds-p-around_medium"
    				id="modal-content-id-1"
    			>
    					<p>{confirmationModalData.message}</p>
    			</div>
    			<div class={confirmationModalData.footerClass}>
    				<button
    					class="slds-button slds-button_neutral"
    					aria-label={button.buttonLabel}
    					onclick={changePlanType}
    					for:each={changeToButtons}
    					for:item="button"
    					key={button.value}
    					tabindex="0"
    					data-type={button.planType}
    					data-subtype={button.value}
    				>
    					{button.buttonLabel}
    				</button>
    				<button
    					class="slds-button slds-button_brand"
    					onclick={confirmAdd}
    					aria-label={continueWith}
    					data-label={continueWith}
    					tabindex="0"
    				>
    					{continueWith}
    				</button>
    			</div>
    		</div>
    	</section>
    	<div
    		class="slds-backdrop slds-backdrop_open"
    		role="presentation"
    		if:true={showConfirmationModal}
    	>
    	</div>
    </template>
    ```
    
    Here is a sample sfiAdsCustomRadioPaginationHandler.js-meta.xml file.
    
    ```
    <?xml version="1.0" encoding="UTF-8"?>
    <LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
         <apiVersion>610</apiVersion>
         <isExposed>false</isExposed>
         <runtimeNamespace>vlocity_cmt</runtimeNamespace>
    </LightningComponentBundle>
    ```
5. Save your changes.
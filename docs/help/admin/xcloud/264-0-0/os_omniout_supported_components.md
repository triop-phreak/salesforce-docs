---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fb87ed57d56618876adeee4cd1cc4923df804bda9f52a1b00aee6818b1b7e24
title: OmniOut Supported Components (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniout_supported_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniout_supported_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49d993881e969bb8ab79066e1bf206271bccff2263022cb6feb19b2e6cc09497
description: For the managed package runtime, as of Summer '24, certain Salesforce and Omnistudio Lightning web components are supported with OmniOut and off-platform. To ensure that your Omnistudio implementations work with OmniOut, use only the supported components.
products:
  - Omnistudio
release: "264"
---
# OmniOut Supported Components (Managed Package)

For the managed package runtime, as of Summer '24, certain Salesforce and Omnistudio Lightning web components are supported with OmniOut and off-platform. To ensure that your Omnistudio implementations work with OmniOut, use only the supported components.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Due to various limitations, components might work differently on and off platform.

## Lightning Base Components for Off-Platform Use

OmniOut supports these base components. Salesforce has additional Lightning web components that are open source. See the [base LWC recipes in Git](https://github.com/salesforce/base-components-recipes/tree/master/force-app/main/default/lwc).

- lightning/button lightning/buttonGroup lightning/buttonIcon lightning/buttonIconStateful
- lightning/buttonMenu lightning/card lightning/configProvider lightning/empApi
- lightning/fileUpload lightning/formattedDateTime lightning/formattedNumber lightning/icon
- lightning/iconUtils lightning/inputUtils lightning/internationalizationLibrary
- lightning/iso8601Utils lightning/layout lightning/layoutItem lightning/layoutUtils
- lightning/map lightning/menuDivider lightning/menuItem lightning/menuSubheader
- lightning/navigation lightning/overflowLibrary lightning/platformResourceLoader
- lightning/platformShowToastEvent lightning/primitiveButton lightning/primitiveIcon
- lightning/progressBar lightning/resizeObserver lightning/slider lightning/spinner lightning/tab
- lightning/tabBar lightning/tabset lightning/tile lightning/uiObjectInfoApi
- lightning/uiRecordApi lightning/utils lightning/utilsPrivate lightning/viewSource
- lightning/uiRecordApi lightning/utils lightning/utilsPrivate lightning/viewSource

## Supported Omniscript Elements

- omniscriptActionBlock
- omniscriptActionUtils
- omniscriptAggregate
- omniscriptAtomicElement
- omniscriptBaseAction
- omniscriptBaseElement
- omniscriptBaseMixin
- omniscriptBlock
- omniscriptCalculationAction
- omniscriptCancelAction
- omniscriptCheckbox
- omniscriptCurrency
- omniscriptCustomLabels
- omniscriptCustomLwc
- omniscriptDate
- omniscriptDateTime
- omniscriptDeleteAction
- omniscriptDisclosure
- omniscriptDocusignEnvelopeAction
- omniscriptDocusignSignatureAction
- omniscriptDrExtractAction
- omniscriptDrPostAction
- omniscriptDrTransformAction
- omniscriptDrTurboAction
- omniscriptEditBlock
- omniscriptEditBlockLabel
- omniscriptEditBlockNew
- omniscriptEditBlockUtils
- omniscriptEditBlockWrapper
- omniscriptEmail
- omniscriptEmailAction
- omniscriptFile
- omniscriptFormattedRichText
- omniscriptFormula
- omniscriptGroupElement
- omniscriptHeader
- omniscriptHttpAction
- omniscriptImage
- omniscriptInternalUtils
- omniscriptIpAction
- omniscriptKnowledgeBase
- omniscriptLineBreak
- omniscriptLookup
- omniscriptMatrixAction
- omniscriptMessaging
- omniscriptModal
- omniscriptMultiselect
- omniscriptNavigateAction
- omniscriptNumber
- omniscriptOptionsMixin
- omniscriptPassword
- omniscriptPdfAction
- omniscriptPlacesTypeahead
- omniscriptRadio
- omniscriptRadioGroup
- omniscriptRange
- omniscriptRemoteAction
- omniscriptRestApi
- omniscriptRouter
- omniscriptSaveForLaterAcknowledge
- omniscriptSelect
- omniscriptSetErrors
- omniscriptSetValues
- omniscriptStep
- omniscriptStepChart
- omniscriptStepChartItems
- omniscriptTelephone
- omniscriptText
- omniscriptTextBlock
- omniscriptTextarea
- omniscriptTime
- omniscriptTrackingServiceUtils
- omniscriptTypeahead
- omniscriptTypeaheadBlock
- omniscriptUrl
- omniscriptUtils
- omniscriptValidation

## Supported Flexcard Elements

- baseFlexElementMixin
- baseInputElement
- carddesignerUtility
- flexCardMixin
- flexCardState
- flexCardUtility
- flexCardUtils
- block
- customLwcWrapper
- flexAction
- flexChart
- flexIcon
- flexImg
- flexMenu
- flexMultiSelectInput
- flexRadioInput
- flexToggle

## Supported Insurance Lightning Web Components

- insOsSingleInstance
- insOsMultiInstance
- insOsMultiInstanceGrandchildren
- insOsProductSelection
- insOsProductRulesReview
- insOsConfirmation

## Supported Salesforce Omnistudio Base Lightning Web Components

- accordion
- accordionSection
- action
- actionUtility
- alert
- asyncUtils
- baseFlexElementMixin
- button
- carousel
- carouselItem
- checkboxGroup
- checkboxImageGroup
- combobox
- currencyjs
- customEvents
- dataInterpolation
- dataTable
- dataTableCell
- datePicker
- date\_fns
- datetimePicker
- demolwcLabels
- errorView
- form
- googlePlacesService
- icon
- imask
- img
- input
- layout
- layoutItem
- list
- listItems
- lodash
- maskedInput
- menu
- menuItem
- modal
- navigateAction
- outputField
- pill
- popover
- progressBar
- prompt
- propertyPanel
- propertySection
- radioColorPickGroup
- radioGroup
- radioImageGroup
- relatedList
- routableView
- router
- salesforceUtils
- sdkUtility
- sldsHeader
- slider
- spinner
- tab
- tabset
- textarea
- timePicker
- toast
- toggle
- tooltip
- tree
- treeItem
- typeahead
- utility
- vlocDayJSHelpers
- vlocityBaseApp
- wizard
- wizardItem
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 931157d6d78e6748e896f98e5a3e9c1d904a593a9be5eb7c6cf590327cd97ff7
title: Customizable and Uncustomizable Omniscript Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_standard_supported_and_unsupported_omniscript_elements_for_customization.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_standard_supported_and_unsupported_omniscript_elements_for_customization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cb6cf801e66643b358578b510e3977853eb85484f541b3b2d2eb9c856bf769b
description: You can extend most, but not all, Omniscript components.
products:
  - Omnistudio
release: "264"
---
# Customizable and Uncustomizable Omniscript Elements

You can extend most, but not all, Omniscript components.

## Customizable Omniscript Elements

You can extend these Omniscript components:

- Action Elements
    
    - omniscriptCalculationAction
    - omniscriptCancelAction
    - omniscriptDeleteAction
    - omniscriptDocusignEnvelopeAction
    - omniscriptDocusignSignatureAction
    - omniscriptDrExtractAction
    - omniscriptDrPostAction
    - omniscriptDrTransformAction
    - omniscriptDrTurboAction
    - omniscriptEmailAction
    - omniscriptHttpAction
    - omniscriptIpAction
    - omniscriptMatrixAction
    - omniscriptNavigateAction
    - omniscriptPdfAction
    - omniscriptRemoteAction
    - omniscriptSetErrors
    - omniscriptSetValues
- Miscellaneous Elements
    
    - omniscriptModal
    - omniscriptSaveForLaterAcknowledge
    - omniscriptStepChart
- Display Elements
    
    - omniscriptLineBreak
    - omniscriptTextBlock
- Functions
    
    - omniscriptAggregate
    - omniscriptFormula
    - omniscriptMessaging
- Group Elements
    
    - omniscriptActionBlock
    - omniscriptBlock
    - omniscriptEditBlock
    - omniscriptEditBlockLabel
    - omniscriptEditBlockNew
    - omniscriptRadioGroup
    - omniscriptStep
    - omniscriptTypeaheadBlock
- Input Elements
    
    - omniscriptCheckbox
    - omniscriptCurrency
    - omniscriptDate
    - omniscriptDateTime
    - omniscriptDisclosure
    - omniscriptEmail
    - omniscriptFile
    - omniscriptImage
    - omniscriptLookup
    - omniscriptMultiselect
    - omniscriptNumber
    - omniscriptPassword
    - omniscriptRadio
    - omniscriptRange
    - omniscriptSelect
    - omniscriptTelephone
    - omniscriptText
    - omniscriptTextarea
    - omniscriptTime
    - omniscriptUrl

## Omniscript Elements that can’t be Customized

You can't customize these Omniscript elements.:

- omniscriptAtomicElement
- omniscriptBaseAction
- omniscriptBaseElement
- omniscriptCustomLabels
- omniscriptCustomLwc
- omniscriptEditBlockUtils
- omniscriptEditBlockWrapper
- omniscriptFormattedRichText
- omniscriptGroupElement
- omniscriptInternalUtils
- omniscriptOptionsMixin
- omniscriptPlacesTypeahead
- omniscriptRestApi
- omniscriptStepChartItems
- omniscriptTrackingServiceUtils
- omniscriptUtils
- omniscriptValidation
- omniscriptActionUtilsForCore
- omniscriptActionUtilsForCoreExample
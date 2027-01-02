---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c6c78542e8ce709ee2fcbea8ad580ae62b22210ca146af952f204aa12c28fc3
title: Utility Bar API Method Parity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/sforce-api-console-js-utility-parity.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-js-utility-parity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 948840027c60ec0d2920c639d6aabbac9ef212797761a7c7b385d29bb7f93ee2
products:
  - Service Cloud
---

# Utility Bar API Method Parity

The utility bar API provides methods for Aura Components and Lightning Web Components (LWC) in Lightning Experience only. Salesforce Classic isn’t supported.

This table shows how the LWC methods map to Aura Components methods. Both can interoperate on the same page. We recommend using LWC to build user interfaces using modern web standards.

**important:** Before you can use the utility bar API with LWC, Lightning Web Security must be enabled in your organization.

## Methods for Utility Bars

|Utility Bar Methods for LWC|Utility Bar Methods for Aura Components|
|---------------------------|---------------------------------------|
|[enableModal()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lwc-enablemodal.md)|[toggleModalMode()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-togglemodalmode.md)|
|[enablePopout()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lwc-enablepopout.md)|[disableUtilityPopOut()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-disableutilitypopout.md)|
|[getAllUtilityInfo()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-getallutilityinfo.md)|Same as LWC.|
|[getInfo()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lwc-getinfo.md)|[getUtilityInfo()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-getutilityinfo.md)|
|[minimize()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lwc-minimize.md)|[minimizeUtility()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-minimizeitem.md)|
|[onUtilityClick()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-onutilityclick.md)|Same as LWC.|
|[open()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lwc-open.md)|[openUtility()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-openutility.md)|
|[updatePanel()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lwc-updatepanel.md)|Update a utility panel using one or more of these methods.<ul><li>[setPanelHeaderIcon()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-setpanelheadericon.md)</li><li>[setPanelHeaderLabel()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-setpanellabel.md)</li><li>[setPanelHeight()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-setpanelheight.md)</li><li>[setPanelWidth()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-setpanelwidth.md)</li></ul>|
|[updateUtility()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lwc-updateutility.md)|Update a utility using one or more of these methods.<ul><li>[setUtilityHighlighted()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-setutilityhighlighted.md)</li><li>[setUtilityIcon()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-setutilityicon.md)</li><li>[setUtilityLabel()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-setutilitylabel.md)</li></ul>|
|[EnclosingUtilityId context wire adapter](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lwc-enclosingutilityid.md)|[getEnclosingUtilityId()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-getenclosingutilityid.md)|

## Utility Bar API Considerations

Consider these additional guidelines.

-   For LWC, the `utilityId` parameter is always required. For Aura Components, `utilityId` can be optional if it’s called from within a utility.
-   For LWC, to retrieve the record context from a component in a utility, use the [`CurrentPageReference` wire adapter](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/sforce-api-console-js-lightning-utility-bar-page-context.md). For Aura Components, implement the `force:hasRecordId` interface on your custom component.
-   The [isUtilityPoppedOut()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-isutilitypoppedout.md) Aura Components method doesn’t have an LWC equivalent. You can use the [getAllUtilityInfo()](https://developer.salesforce.com/docs/service/api-console/guide/lightning-api/utilitybarapi/sforce-api-console-lightning-getallutilityinfo.md) method to retrieve the same information.


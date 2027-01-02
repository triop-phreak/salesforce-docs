---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3be472f631d817d42e8ed309ef9c5af8e299ba11ed50ec926b9b9e71813cd764
title: Methods for the Utility Bar in Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/utilitybarapi/sforce-api-console-methods-lightning-utilitybarapi.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-methods-lightning-utilitybarapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8af97ed6967b4445fd1f73678815844b4f08a117a9e638df6807110ca26e1010
products:
  - Service Cloud
---

# Methods for the Utility Bar in Lightning Experience

The utility bar houses Aura components and Lightning web components, providing users quick access to tools they use often. The utility bar is available in Lightning Experience only. Both Lightning Web Components (LWC) and Aura Components support the utility bar methods, with usage differences noted on each method.

To understand how the utility bar methods for LWC map to the methods for Aura Components, see [Utility Bar API Method Parity](https://developer.salesforce.com/docs/service/sforce-api-console-js-utility-parity.md).

These methods are available for working with the utility bar.

-   **[disableUtilityPopOut() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-disableutilitypopout.md)**  


    Disables pop-out for a utility. This method isn’t supported for Lightning Web Components (LWC).

-   **[enableModal() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lwc-enablemodal.md)**  


    Toggles modal mode for a utility. While in modal mode, an overlay blocks users from using the console while the utility panel is visible. This method is available for Lightning Web Components (LWC) only.

-   **[enablePopout() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lwc-enablepopout.md)**  


    Toggles pop-out mode on a utility. Enabling pop-out mode on a utility displays the utility in a separate child window. This method is available for Lightning Web Components (LWC) only.

-   **[getAllUtilityInfo() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-getallutilityinfo.md)**  


    Returns the state of all utilities as an array of `utilityInfo` objects.

-   **[getEnclosingUtilityId() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-getenclosingutilityid.md)**  


    Returns the ID of the enclosing utility, or false if not within a utility. This method isn’t supported for Lightning Web Components (LWC).

-   **[getInfo() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lwc-getinfo.md)**  


    Returns the state of the current utility as a `utilityInfo` object. This method is available for Lightning Web Components (LWC) only.

-   **[getUtilityInfo() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-getutilityinfo.md)**  


    Returns the state of the current utility as a `utilityInfo` object. This method isn’t supported for Lightning Web Components (LWC).

-   **[isUtilityPoppedOut() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-isutilitypoppedout.md)**  


    Determines whether the utility is in a popped-out state. This method isn’t supported for Lightning Web Components (LWC).

-   **[minimize() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lwc-minimize.md)**  


    Minimizes a utility. This method is available for Lightning Web Components (LWC) only.

-   **[minimizeUtility() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-minimizeitem.md)**  


    Minimizes a utility. This method isn’t supported for Lightning Web Components (LWC).

-   **[onUtilityClick() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-onutilityclick.md)**  


    Registers an `eventHandler` for the utility. This `eventHandler` is called when the utility is clicked.

-   **[open() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lwc-open.md)**  


    Opens a utility. If the utility is already open, this method has no effect. Only one utility can be open at a time. If another utility is already open, `open()` minimizes the utility. This method is available for Lightning Web Components (LWC) only.

-   **[openUtility() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-openutility.md)**  


    Opens a utility. If the utility is already open, this method has no effect. Only one utility can be open at a time. If another utility is already open, `openUtility()` minimizes the utility. This method isn’t supported for Lightning Web Components (LWC).

-   **[setPanelHeaderIcon() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-setpanelheadericon.md)**  


    Sets the icon of a utility’s panel. This icon is displayed in the utility panel header. This method isn’t supported for Lightning Web Components (LWC).

-   **[setPanelHeaderLabel() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-setpanellabel.md)**  


    Sets the label of a utility’s panel. This label is displayed in the utility panel header. This method isn’t supported for Lightning Web Components (LWC).

-   **[setPanelHeight() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-setpanelheight.md)**  


    Sets a utility panel’s height. This method isn’t supported for Lightning Web Components (LWC).

-   **[setPanelWidth() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-setpanelwidth.md)**  


    Sets a utility panel’s width. This method isn’t supported for Lightning Web Components (LWC).

-   **[setUtilityHighlighted() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-setutilityhighlighted.md)**  


    Sets a utility as highlighted, giving it a badge and a more prominent background color. This method isn’t supported for Lightning Web Components (LWC).

-   **[setUtilityIcon() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-setutilityicon.md)**  


    Sets the icon of a utility. This icon is displayed in the utility bar. This method isn’t supported for Lightning Web Components (LWC).

-   **[setUtilityLabel() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-setutilitylabel.md)**  


    Sets the label of a utility. This text is displayed in the utility bar. This method isn’t supported for Lightning Web Components (LWC).

-   **[toggleModalMode() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lightning-togglemodalmode.md)**  


    Toggles modal mode for a utility. While in modal mode, an overlay blocks users from using the console while the utility panel is visible. This method isn’t supported for Lightning Web Components (LWC).

-   **[updatePanel() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lwc-updatepanel.md)**  


    Specifies a label and icon on the utility panel, and provides a height and width for the panel. This method is available for Lightning Web Components (LWC) only.

-   **[updateUtility() for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lwc-updateutility.md)**  


    Specifies a label and icon on the utility bar, and sets a utility as highlighted. This method is available for Lightning Web Components (LWC) only.

-   **[EnclosingUtilityId Context Wire Adapter for Lightning Experience](https://developer.salesforce.com/docs/service/api-console/utilitybarapi/sforce-api-console-lwc-enclosingutilityid.md)**  


    Determines if the component is within a utility. This wire adapter is available for Lightning Web Components (LWC) only.



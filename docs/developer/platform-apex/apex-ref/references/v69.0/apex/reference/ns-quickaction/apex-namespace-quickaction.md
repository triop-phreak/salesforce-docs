---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 622a7938a029268e6e79a2bc4af7d9eff185b8cddfc54d3f76b23116f5d40aaf
title: QuickAction Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-quickaction/apex-namespace-quickaction.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-quickaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e9cc4dea060879b95f73fb413f77ffe57456a30686d99ad71755924b26e7ad0
products:
  - Salesforce Platform
---

# QuickAction Namespace

The `QuickAction` namespace provides classes and methods for quick actions.

The following are the classes in the `QuickAction` namespace.

-   **[DescribeAvailableQuickActionResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-quickaction/describeavailablequickactionresult/apex-class-quickaction-describeavailablequickactionresult.md#describeavailablequickactionresult-class)**  


    Contains describe metadata information for a quick action that is available for a specified parent.

-   **[DescribeLayoutComponent Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-quickaction/describelayoutcomponent/apex-class-quickaction-describelayoutcomponent.md#describelayoutcomponent-class)**  


    Represents the smallest unit in a layout—a field or a separator.

-   **[DescribeLayoutItem Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-quickaction/describelayoutitem/apex-class-quickaction-describelayoutitem.md#describelayoutitem-class)**  


    Represents an individual item in a `QuickAction.DescribeLayoutRow`.

-   **[DescribeLayoutRow Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-quickaction/describelayoutrow/apex-class-quickaction-describelayoutrow.md#describelayoutrow-class)**  


    Represents a row in a `QuickAction.DescribeLayoutSection`.

-   **[DescribeLayoutSection Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-quickaction/describelayoutsection/apex-class-quickaction-describelayoutsection.md#describelayoutsection-class)**  


    Represents a section of a layout and consists of one or more columns and one or more rows (an array of `QuickAction.DescribeLayoutRow`).

-   **[DescribeQuickActionDefaultValue Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-quickaction/describequickactiondefaultvalue/apex-class-quickaction-describequickactiondefaultvalue.md#describequickactiondefaultvalue-class)**  


    Returns a default value for a quick action.

-   **[DescribeQuickActionParameter Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-quickaction/describequickactionparameter/apex-class-quickaction-describequickactionparameter.md#describequickactionparameter-class)**  


    Represents the parameters corresponding to a quick action.

-   **[DescribeQuickActionResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-quickaction/describequickactionresult/apex-class-quickaction-describequickactionresult.md#describequickactionresult-class)**  


    Contains describe metadata information for a quick action.

-   **[QuickActionDefaults Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-quickaction/quickactiondefaults/apex-class-quickaction-quickactiondefaults.md#quickactiondefaults-class)**  


    Represents an abstract Apex class that provides the context for running the standard Email Action on Case Feed and the container of the Email Message fields for the action payload. You can override the target fields before the standard Email Action is rendered.

-   **[QuickActionDefaultsHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-quickaction/quickactiondefaultshandler/apex-interface-quickaction-quickactiondefaultshandler.md#quickactiondefaultshandler-interface)**  


    The `QuickAction.QuickActionDefaultsHandler` interface lets you specify the default values for the standard Email and Send Email actions in the case feed. You can use this interface to specify the From address, CC address, BCC address, subject, and email body for the Email action in the case feed. You can use the interface to pre-populate these fields based on the context where the action is displayed, such as the case origin (for example, country) and subject.

-   **[QuickActionRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-quickaction/quickactionrequest/apex-class-quickaction-quickactionrequest.md#quickactionrequest-class)**  


    Use the `QuickAction.QuickActionRequest` class for providing action information for quick actions to be performed by `QuickAction` class methods. Action information includes the action name, context record ID, and record.

-   **[QuickActionResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-quickaction/quickactionresult/apex-class-quickaction-quickactionresult.md#quickactionresult-class)**  


    After you initiate a quick action with the `QuickAction` class, use the `QuickActionResult` class for processing action results.

-   **[SendEmailQuickActionDefaults Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-quickaction/sendemailquickactiondefaults/apex-class-quickaction-sendemailquickactiondefaults.md#sendemailquickactiondefaults-class)**  


    Represents an Apex class that provides: the From address list; the original email’s email message ID, provided that the reply action was invoked on the email message feed item; and methods to specify related settings on templates. You can override these fields before the standard Email Action is rendered.



---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0208659e4167efe62b93f60c31ae5d8ded10547cb331910dd24dc7a8d9720e9
title: VisualEditor Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-visualeditor/apex-namespace-visualeditor.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-visualeditor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93aed98f696d25501d8ac0a57ad7778f0ffbbc6f71c503fbe3f6d1812384b5dd
products:
  - Salesforce Platform
---

# VisualEditor Namespace

The `VisualEditor` namespace provides classes and methods for interacting with the Lightning App Builder. The classes and methods in this namespace operate on Lightning components, which include Lightning web components and Aura components.

As of Spring ’19 (API version 45.0), you can build Lightning components using two programming models: the Lightning Web Components model, and the original Aura Components model. Lightning web components are custom HTML elements built using HTML and modern JavaScript. Lightning web components and Aura components can coexist and interoperate on a page.

Configure Lightning web components and Aura components to work in Lightning App Builder and Experience Builder. Admins and end users don’t know which programming model was used to develop the components. To them, they’re simply Lightning components.

The following are the classes in the `VisualEditor` namespace.

-   **[DataRow Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-visualeditor/datarow/apex-class-visualeditor-datarow.md#datarow-class)**  


    Contains information about one item in a picklist used in a Lightning component on a Lightning page.

-   **[DesignTimePageContext Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-visualeditor/designtimepagecontext/apex-class-visualeditor-designtimepagecontext.md#designtimepagecontext-class)**  


    A class that provides context information about a Lightning page. It can be used to help define the values of a picklist in a Lightning component on a Lightning page based on the page’s type and the object with which it’s associated.

-   **[DynamicPickList Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-visualeditor/dynamicpicklist/apex-class-visualeditor-dynamicpicklist.md#dynamicpicklist-class)**  


    An abstract class, used to display the values of a picklist in a Lightning component on a Lightning page.

-   **[DynamicPickListRows Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-visualeditor/dynamicpicklistrows/apex-class-visualeditor-dynamicpicklistrows.md#dynamicpicklistrows-class)**  


    Contains a list of picklist items in a Lightning component on a Lightning page.



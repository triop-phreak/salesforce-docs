---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc992d64151fce030af587fb23c3071c805c7f8e6538f6148553af1bc154c551
title: Optimize the View State
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/best-practices/best-practices-performance/pages-best-practices-perf-view-state.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-best-practices-perf-view-state.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39207befe68d5571a0f5b5f99ef9a808ebcde86a9a07b234854b9ee92c960651
products:
  - Salesforce Platform
---

# Optimize the View State

To maintain a Visualforce page’s view state, Lightning Platform stores the state of components, field values, and the controller as an encrypted string in a hidden form element. The view state has a limit of 170 KB. A large view state requires longer processing times for each request, including serialization and deserialization time, and encryption and decryption time. If you reduce the view state size, then your page can load faster and stall less often.

To examine a Visualforce page’s view state, set the Development Mode and the Show View State in Development Mode user permissions. The View State tab in the development mode footer displays the distribution of the view state. Make sure you know the view state size of each page, and test with large data volumes to prevent issues that can occur after deployment.

To reduce the view state:

-   Use filters and pagination to reduce data that requires state.
-   Declare an instance variable with a `transient` keyword if the variable is only useful for the current request. A transient variable isn’t included in the view state.
-   Refine your SOQL calls to return only data that's relevant to the Visualforce page.
-   Reduce the number of components that your page depends on.
-   Make data read-only. Use the `<apex:outputText>` component instead of the `<apex:inputField>` component.
-   Use JavaScript remoting. Unlike the `<apex:actionFunction>` component, JavaScript remoting doesn’t require an `<apex:form>` component. JavaScript remoting doesn’t reduce the overall view state of a page, but your page generally performs better without the need to transmit, serialize, and deserialize the view state. The tradeoffs are the loss of the `reRender` attribute and the necessity of additional JavaScript code to handle callbacks.

**See Also**  


-   [Using the Development Mode Footer](https://developer.salesforce.com/docs/platform/tools/pages-tools-edit-toolbar.md)
-   [*Apex Developer Guide*: Using the transient Keyword](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_keywords_transient.htm)
-   [JavaScript Remoting for Apex Controllers](https://developer.salesforce.com/docs/platform/javascript/pages-js-remoting.md)


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b3c7788c25999a494211f187c100ea465b4967e0a8991720706a81538c304fe
title: RefreshView API User Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/refreshview/data-refreshview-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-refreshview-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c918717a8ed5d77f27af4dacdbc3bf589424db2f7bfba33957a595a20e634690
products:
  - Salesforce Platform
---
# RefreshView API User Experience

Reliable content refresh is a fundamental web UX requirement and can be either user-driven or app-invoked.

A typical flow for a user-triggered refresh is:

1.  A Lightning web component displays a button (or other user interface control) to start a process that synchronizes the data being displayed in the component with its source.
2.  When the button is tapped, the button component dispatches a [`RefreshEvent`](https://developer.salesforce.com/docs/platform/reference/refreshview/reference-lightning-refreshevent-data-type.md) event.
3.  The nearest level container component, which is registered with the RefreshView API, receives the `RefreshEvent`, stopping its propagation.
4.  The components’ refresh handlers initiate the refresh process on the appropriate components. They can display spinners, perform instrumentation, and do other things to prepare the UI to be refreshed.
5.  Descendant components of the handler participate in the refresh process through exposed API hooks. They can fetch data from a Salesforce org or perform other tasks to synchronize displayed data with the external data source.
6.  The refresh for the component hierarchy completes when all data is synchronized and updated onscreen.

For an app-triggered refresh:

1.  An application determines that a refresh is needed for a view to ensure the data is synchronized. For example, a refresh is needed after a reauthentication from an expired session, or after a pull-to-refresh action on a mobile UI.
2.  From this point, the refresh flow is similar to that described above for user-triggered refreshes.

**See Also**

- [Use RefreshView API](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-api.md)
- [RefreshView API Example](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-example.md)

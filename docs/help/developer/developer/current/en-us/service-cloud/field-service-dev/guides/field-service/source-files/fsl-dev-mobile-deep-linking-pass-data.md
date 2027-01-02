---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2533590c92a20b07231d41888162392dcf69e64337ffdc66bc34f96cf3cd110
title: Pass Data to an LWC with Deep Linking
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/fsl-dev-mobile-deep-linking-pass-data.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-mobile-deep-linking-pass-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6a7f2af6cc7fdb8c6b32f82a55897c3951fe96661a8fc7598d441b64397c3d3
products:
  - Field Service
---

# Pass Data to an LWC with Deep Linking

Pass data between Lightning web components (LWC) or from external apps to an LWC with deep linking. LWC with deep linking is available for the Field Service mobile app on both Android and iOS devices.

To pass parameters using deep linking, such as passing data into an LWC form, use the quick actions URI schema with your LWC quick action as the `<api_name>`, followed by the parameter key and value pairs.

```nolang
com.salesforce.fieldservice://v1/sObject/<id>/quickaction/<api_name>?<parameterKey1>=<parameterValue1>&<parameterKey2>=<parameterValue2>&...
```

Here’s an example of a deep link URL that passes the first and last name of Jane Doe to an LWC using a quick action called `LWC_Pass_Fields`.

```nolang
/quickaction/LWC_Pass_Fields?FirstName=Jane&LastName=Doe
```

To pass the data, also update the LWC source code of the current page reference, the LWC that the deep link opens. Here’s an example of an LWC that passes the parameter value into the corresponding parameter key of the current page reference.

```javascript
import {CurrentPageReference} from 'lightning/navigation';

// Declare the variable for the parameter value.
parameterValue;

// Call the page reference that describes the current LWC page.
@wire(CurrentPageReference)
setCurrentPageReference(currentPageReference) {
  // Pass parameter values using the currentPageReference state attribute.
  // Replace <parameterKey> with the parameter key name used in the deep link URL.
  this.parameterValue = currentPageReference.state.<parameterKey>;
}
```


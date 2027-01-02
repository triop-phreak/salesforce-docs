---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2329858a175494977ee43b3f6cfdae028d64cd5d3dd9580659e920727ce8a64a
title: Use LMO-to-Subscriber Feature Parameters to Enable and Disable Features
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/fma/pd-fma-lmo-to-subscriber.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/pd-fma-lmo-to-subscriber.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab10f8fd164b3103c8f2c6a5fcf39403dfeb2de0db8119e4d5c37108b9dade36
products:
  - AppExchange
---

# Use LMO-to-Subscriber Feature Parameters to Enable and Disable Features

Feature parameters with a data flow direction value of `LMO to Subscriber` are writable at your end and read-only in your subscriber’s org. These feature parameters serve as permissions or limits. Use LMO-to-subscriber feature parameters to enable or disable new features or to control how many of a given resource your subscriber can use. Or, enable features for a limited trial period. Assign values to LMO-to-subscriber feature parameters by updating junction object records in your LMO, and then check those values in your code.

- **[Assign Override Values in Your LMO](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/fma-assign-override-values.md)**


    To override the default value of a feature parameter in a subscriber’s org, update the appropriate junction object record in your LMO.

- **[Check LMO-to-Subscriber Values in Your Code](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/pd-fma-check-lmo-to-subscriber-values.md)**


    You can reference feature parameters in your code, just like you’d reference any other custom object.

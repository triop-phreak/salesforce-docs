---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6fc44e030d8e1f486786adbe562e5eb08dec0640281d870e29367a7fe82613a
title: fscwmgen Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fscwmgen/apex-namespace-fscwmgen.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-namespace-fscwmgen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0116407f2d4abd8c1e806e310123e59945331c312968763139ab2afb66420557
products:
  - Financial Services
---

# fscwmgen Namespace

The `fscwmgen` namespace provides an interface used for Record Alerts.

**note:** The RecordAlertProvider namespace cannot be used in DML operations.

The following are the classes in the `fscwmgen` namespace.

-   **[RecordAlertActionInfo Class](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/recordalertactioninfo/apex-class-fscwmgen-recordalertactioninfo.md)**  


    Represents information about the action taken on the record alert.

-   **[RecordAlertInfo Class](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/recordalertinfo/apex-class-fscwmgen-recordalertinfo.md)**  


    Represents details about the record alert.

-   **[RecordAlertProvider Interface](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/recordalertprovider/apex-interface-fscwmgen-recordalertprovider.md)**  


    Implement this interface to provide record alerts and to perform actions on the record alerts.

-   **[RecordAlertsWrapper Class](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/recordalertswrapper/apex-class-fscwmgen-recordalertswrapper.md)**  


    Use the callable RecordAlertsWrapper class to fetch Record Alert data. For Financial Services Cloud, you can group the results by Financial Account and Record Alert Category.



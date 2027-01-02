---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a9684783fc59a39e365d68eedb2f2b3167fcc6e9f6b30eb6df419b12ee953bc
title: fscserviceprocesses Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fscserviceprocesses/apex-namespace-fscserviceprocesses.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-namespace-fscserviceprocesses.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c19ba37f671a03f2dc835439993e1d043aef907268dfb08db5e8c266b8bac44
products:
  - Financial Services
---

# fscserviceprocesses Namespace

The `fscserviceprocesses` namespace provides classes used in Service Process OmniScripts.

**note:** The fscserviceprocesses namespace cannot be used in DML operations.

The following are the classes in the `fscserviceprocesses` namespace.

-   **[AddressUpdateHelperFunctions Class](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-class-fscserviceprocesses-addressupdatehelperfunctions.md)**  


    The callable AddressUpdateHelperFunctions class provides data conversion functions for use in the Change Address OmniScript.

-   **[FeeReversalHelperFunctions Class](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-class-fscserviceprocesses-feereversalhelperfunctions.md)**  


    The callable FeeReversalHelperFunctions class provides data conversion functions for use in the Fee Reversal OmniScript. This class accepts a list of transactions from the related Fee Reversal Case Object and the corresponding Fee Reversal amounts as inputs and calls the Fee Reversal Mule API endpoint.



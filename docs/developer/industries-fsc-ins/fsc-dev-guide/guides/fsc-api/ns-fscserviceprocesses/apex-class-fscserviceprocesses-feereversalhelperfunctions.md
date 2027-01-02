---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fe9755475a34b0edf71f6da4d851f9f96b905f4d12964a423c1a418ae66ecd9
title: FeeReversalHelperFunctions Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fscserviceprocesses/apex-class-fscserviceprocesses-feereversalhelperfunctions.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-class-fscserviceprocesses-feereversalhelperfunctions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1011e3855fc9bd45c2710a3885beb2cafad32f0cafc46efd501a6edd376907b3
products:
  - Financial Services
---

# FeeReversalHelperFunctions Class

The callable FeeReversalHelperFunctions class provides data conversion functions for use in the Fee Reversal OmniScript. This class accepts a list of transactions from the related Fee Reversal Case Object and the corresponding Fee Reversal amounts as inputs and calls the Fee Reversal Mule API endpoint.

## Namespace

[fscserviceprocesses](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-namespace-fscserviceprocesses.md)

## Usage

The FeeReversalHelperFunctions class is a helper function for the GET and POST methods of the SvcCatalogRequest Connect API. The Fee Reversal OmniScript calls Integration Procedures that call the FeeReversalHelperFunctions methods via Remote Actions.

-   **[FeeReversalHelperFunctions Methods](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fscserviceprocesses-feereversalhelperfunctions-methods.md)**  



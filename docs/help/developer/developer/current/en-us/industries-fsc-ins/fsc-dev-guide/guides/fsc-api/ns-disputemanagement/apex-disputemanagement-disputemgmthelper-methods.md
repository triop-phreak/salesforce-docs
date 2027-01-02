---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92539d9cbbf022de6e30f46eb0e802cbb6a06a6694389580834fb9cdfb39185c
title: DisputeMgmtHelper Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-disputemanagement/apex-disputemanagement-disputemgmthelper-methods.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-disputemanagement-disputemgmthelper-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1158cb43bb0ee0b01bae77ce86e3c9251c11bdaa3d63c645a40824b33ac4d60
products:
  - Financial Services
---

# DisputeMgmtHelper Methods

The following are methods for `DisputeMgmtHelper`.

`DisputeMgmtHelper` is a callable class. Its main method is `call`.

-   **[call(action, args)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-disputemanagement-disputemgmthelper-call.md)**  


    This method calls one of the available `DisputeMgmtHelper` actions and passes arguments to that action.

-   **[getDisputeItems(caseId)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-disputemanagement-disputemgmthelper-getdisputeitems.md)**  


    Returns disputed transactions related to the specified Case ID. Called by the createDisputeItemMerchAlert, getAlertStatusDetails, getDisputeBatchDetails actions of the call method.

-   **[getEthocaAPIRequest(disputeItems, disputeType, namedCredential)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-disputemanagement-disputemgmthelper-getethocaapirequest.md)**  


    Prepares the payload used in the dispute flow and sends it to the integration provider, retrying if necessary.



---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 795614c551d78d5a14969300af1f9909df4a567a73ca089467844313dc5c2aa1
title: User Interface Customization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-ui-customization.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-ui-customization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 633448e7ab8a4149e445c3e7645d2a43e457e2da824243a8d986086764925fd5
products:
  - Consumer Goods
---

# User Interface Customization

This section provides information on how to customize the TPM user interface.

-   **[UI Customization](https://developer.salesforce.com/docs/industries/retail-api/apex-api/tpm-ui-customization/ui-customization.md)**  


    All managed packages provided UI components are replaceable by custom implementations if the default requirements are not suited for your implementation.

-   **[APEX Configuration](https://developer.salesforce.com/docs/industries/retail-api/apex-api/tpm-ui-customization/apex-setup.md)**  


    In order to customize the `Promotion Save` process in APEX layer, you must introduce a callable APEX class as a customization hook.

-   **[LWC Configuration](https://developer.salesforce.com/docs/industries/retail-api/apex-api/tpm-ui-customization/lwc-setup.md)**  


    In order to access the TPM promotion data in LWC layer, the `tpm-promotion` service component is used. Use the tpm-promotion component to hook into the promotion state and be able to extract data from the promotion (through events) and push new data to the promotion (through methods).

-   **[Apex Save Process Customization](https://developer.salesforce.com/docs/industries/retail-api/apex-api/tpm-ui-customization/apex-save-customization.md)**  


    This section provides information on the different workflow process to customize the save process using APEX calls.



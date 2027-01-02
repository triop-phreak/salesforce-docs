---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84f30fd8dfcd3c34a3f50ded1fdf838724c1876bc543ba3c68ab2e9b5caa20c3
title: New Promotion Wizard Invocable Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/rcg-tpm-new-promotion-apex-wrapper.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rcg-tpm-new-promotion-apex-wrapper.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29f9d48af93ca8d2e378bfe32b0a9d4fa3a987e47298d4bd236ac4e6c78f17e4
products:
  - Consumer Goods
---

# New Promotion Wizard Invocable Actions

This class contains support for Data Source providers used in the NewPromotion wizard.

-   **[getAccounts](https://developer.salesforce.com/docs/industries/retail-api/guide/apex/getaccounts.md)**  


    This method returns the list of accounts valid for the period defined by the input date from and the date through.

-   **[getAccountSets](https://developer.salesforce.com/docs/industries/retail-api/guide/apex/getaccountsets.md)**  


    This method returns the list of account sets valid for the period defined by the input date from and date through.

-   **[getPromotionTemplates](https://developer.salesforce.com/docs/industries/retail-api/guide/apex/getpromotiontemplates.md)**  


    This method returns the list of promotion templates along with additional information. The method will search for promotion templates where the "Display_In_MetadataWizard__c" field is set to true unless the "all" parameter is set to true.

-   **[getProducts](https://developer.salesforce.com/docs/industries/retail-api/guide/apex/getproducts.md)**  


    This method returns the list of tactic templates related to the input promotion template.

-   **[getPromotionKPIs](https://developer.salesforce.com/docs/industries/retail-api/guide/apex/getpromotionkpis.md)**  


    This method returns the list of editable and editable calculated KPIs on promotion level for the input promotion template

-   **[getTacticCompensationModels](https://developer.salesforce.com/docs/industries/retail-api/guide/apex/gettacticcompensationmodels.md)**  


    This method returns the list of valid compensation model values for a tactic template based on the tactic template defined tactic record type.

-   **[getTacticKPIs](https://developer.salesforce.com/docs/industries/retail-api/guide/apex/gettactickpis.md)**  


    This method returns the list of editable and editable calculated KPI's on tactic level for the input ppromotion template and tactic template. It returns all the possible KPI's that are part of the tactic template defined KPI subset in the order defined by the sort field.

-   **[getTacticTemplates](https://developer.salesforce.com/docs/industries/retail-api/guide/apex/gettactictemplates.md)**  


    This method returns the list of tactic templates related to the input promotion template.



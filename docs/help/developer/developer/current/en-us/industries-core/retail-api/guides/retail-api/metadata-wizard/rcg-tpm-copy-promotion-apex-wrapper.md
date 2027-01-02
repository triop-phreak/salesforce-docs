---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46908f59912ed74a9f3897ab3497a533d627b09e4979970da09697f808d06af8
title: Copy Promotion Wizard Invocable Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/rcg-tpm-copy-promotion-apex-wrapper.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rcg-tpm-copy-promotion-apex-wrapper.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc81a2e205ec25c0b8f947c1803972024dc7290744bac296873a86849578a22d
products:
  - Consumer Goods
---

# Copy Promotion Wizard Invocable Actions

This class contains support for Data Source providers used in the CopyPromotion wizard.

-   **[getPromotion](https://developer.salesforce.com/docs/industries/retail-api/guide/copy-promotion-getpromotions.md)**  


    This method returns the requested fields for the given promotion ID.

-   **[getAccounts](https://developer.salesforce.com/docs/industries/retail-api/guide/copy-promotion-getaccounts.md)**  


    This method returns the list of accounts valid for the target promotion. Target promotion timeframe is calculated by the difference in days between the original promotion date and the new date.

-   **[getAccountSets](https://developer.salesforce.com/docs/industries/retail-api/guide/copy-promotion-getaccountsets.md)**  


    This method returns the list of account sets valid for the target promotion. Target promotion timeframe is calculated by the difference in days between the original promotion date and the new date.

-   **[IsPromotionTemplateCopyable](https://developer.salesforce.com/docs/industries/retail-api/guide/copy-promotion-is-promotion-template-copy.md)**  


    This method validates the given promotion has a promotion template that can be copied.

-   **[isPromotionAndUserSameSalesOrg](https://developer.salesforce.com/docs/industries/retail-api/guide/copy-promotion-is-promotion-and-user-same.md)**  


    This method validates if the given promotion belongs to the same Salesorg where the user exists.



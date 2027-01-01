---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f4d5e080c9f12addd3246c7d5608560ab340a241a2c768f554b96d6e95b25e3
title: Localize Marketing Consents in B2B Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_marketingconsents_localize.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_marketingconsents_localize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7fa542733eea38552c34aaafaadadfd32b0ae8ca6729e19fb3c968e88a4cfcf
description: Provide consent requests to buyers in their preferred language.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Localize Marketing Consents in B2B Commerce

Provide consent requests to buyers in their preferred language.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before you begin,

- [Enable Translation Workbench](https://help.salesforce.com/s/articleView?id=commerce.comm_translation_workbench.htm&language=en_US).
- [Configure Salesforce for your global store](https://help.salesforce.com/s/articleView?id=commerce.comm_config_org_for_international.htm&language=en_US).
- [Enable markets for B2B authenticated users](https://help.salesforce.com/s/articleView?id=commerce.comm_markets_b2bauthbuyers.htm&language=en_US).
- [Configure languages and currencies for your store](https://help.salesforce.com/s/articleView?id=commerce.comm_lang_curr_international_b2b_store.htm&language=en_US).
- [Enable marketing consents](https://help.salesforce.com/s/articleView?id=commerce.comm_marketing_consents_enable.htm&language=en_US).
- [Enable data translation](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_data_translation.htm&language=en_US).

To localize marketing consents in your store, complete these steps.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) at the top of the page, and then select **Setup**.
2. In the Quick Find box, enter Translation Workbench, and select **Export**.
3. Select **Data** as the metadata type.
4. Select **Web Store Consent Channel Definition**.
5. Click **Export**.
6. On your local system, open the .STF file you downloaded.
7. Make edits to the file for each language in which consents are displayed. Add the language code and the translated text for each row in the file.
8. Save your changes.
9. In the Quick Find box, enter Translation Workbench, and select **Import**.
    
    Select the file from your local system and then click **Import**.
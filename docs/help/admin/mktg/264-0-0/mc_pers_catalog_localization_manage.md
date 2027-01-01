---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 160e6785f9fb846ca0b3e2de783a1eceefdc04187267d5569c1f6bb61eb02305
title: Manage Catalog Localization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_catalog_localization_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_localization_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f975db1d02b62d84ad0e1da7b7bc91cdb98756240cec41c479d498df0cf5e427
description: You can localize catalog settings, including the language and currency that your site uses, and the catalog metadata. You can define a primary locale and primary currency for each dataset. The primary locale is the dataset’s default locale.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Manage Catalog Localization

You can localize catalog settings, including the language and currency that your site uses, and the catalog metadata. You can define a primary locale and primary currency for each dataset. The primary locale is the dataset’s default locale.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68772e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68772e38 ">To edit catalog settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68772e38 ">A role with Catalog Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. From the main navigation, select **Settings** | **Catalog and Profile Objects**.
2. For **Primary Locale**, select the language that Personalization uses to record your data.
    
    If a locale value isn’t specified on an inbound event, the item data associated with the dataset's default locale is returned in personalization experiences.
3. For **Primary Currency**, select the currency that you want to use for formatting, statistics tracking, and attribution analysis. When selecting the primary currency, keep these considerations in mind.
    
    All monetary data is tracked using the selected primary currency value. For example, if **euro** is the primary currency value, Personalization tracks and records all purchase and conversion data in euros, and all UI references to money appear in euros.
    
    Changing the currency setting impacts transactions only from the time of the change. Because past transactions aren’t recalculated based on the updated currency selection, historical data can appear skewed. For example, if a profile has a loan-to-value of $100, changing the currency selection to euros visibly changes the value to €100, but doesn’t convert the dollar value to euros.
    
    If your site uses more than one currency, Personalization uses the current exchange rate to convert monetary values for reports and analytics. Personalization updates exchange rates every hour and applies them to transactions upon ingestion. Current exchange rates can’t be applied retroactively to past transactions. For example, if transactions from August 1 are ingested on September 1, Personalization applies exchange rates from September 1 to these transactions.
4. If your site supports multiple locales, select **Enable Localization of Catalog Metadata Based on Page Locale** so that Personalization stores metadata separately for each locale.
    
    Personalization formats the language and currency in recommendations using the customer’s locale. For example, a customer in Italy receives the recommendations in Italian and the currency is in euros.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note When localization is turned on, a triggered campaign includes an item only if it has data for the user’s locale and meets locale-specific rules. To make sure the trigger fires for users in a locale, add item data for that locale.. Without this data, the trigger doesn’t fire for the item. An item can pass the initial trigger checks but fail the later locale checks. In this case, the event stream shows a Trigger Disqualification event with the reason “Trigger is no longer applicable.”.
5. Save your work.

#### See Also

- [Catalog Objects](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_object.htm&release=264.0.0&type=5 "Catalog objects and their relationships define the structure of your catalog. Personalization uses catalog objects to interpret and understand customer engagement and affinities. Examples of catalog objects include products, articles, blog posts, categories, brands, styles, and features. Personalization includes several built-in catalog objects, and you can create custom ones to meet your specific needs.")
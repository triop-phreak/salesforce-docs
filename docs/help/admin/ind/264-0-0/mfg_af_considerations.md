---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be165fb92be2e789ad934e3a582772cf4b5bc7f54cda9ee0d92283f13a9bbc7c
title: Considerations for Account Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_af_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_af_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31b185583db0a93d02d6ef789d2c8bcc4a5188517aba04cb2363756ec446d62c
description: Review these considerations before setting up and using Account Forecasting in Manufacturing Cloud.
products:
  - Manufacturing
release: "264"
---
# Considerations for Account Forecasting

Review these considerations before setting up and using Account Forecasting in Manufacturing Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- Account forecasts are only supported for standard fiscal year and not for custom fiscal year.
- Sales agreements for product categories aren’t considered while generating account-based forecasts.
- When you click Show All Periods for an Account Forecast record, you can see all past periods, but you can’t edit the values.
- You can’t mass update custom metrics of account forecasts.
- After you generate the forecast for an account, we recommend that you don’t move past orders, past opportunities, and past sales agreements to future periods. If you move them to future periods, recalculation or rollover of the account forecast will cause the product quantity to reflect twice (in the past and future periods). For example, you have an opportunity in July with a product quantity as 10 and you change the period to September. On recalculation, the product quantity is reflected in both the past and future periods.
- The maximum limit defined for the Account Product Period Forecast object records is 9 million. If the Account Product Period Forecast Record limit in your org is reached, new products aren’t added when recalculating a single account forecast or recalculating all account forecasts. In addition, you can't add new products to forecasts.
- Enter the validation rule for Account Growth Percentage and Market Growth Percentage fields as a percentage. For example, to restrict users from specifying a value greater than 20 in the Account Growth Percentage field, enter the validation rule for this field to be greater than 0.2.
- When list views are selected for account forecasts, account managers can generate forecasts only if either **All users can see this list view** or **Share list view with groups of users** is selected for the list views.
- If the number of display periods is more than 8, you can experience a delay in generation and display of account forecast. After multiple manual adjustments are made on a single page of account forecast, the saving of values and recalculation can take some time.
- We recommend not changing the forecast generation and display settings when the account forecast is being regenerated. Account forecast regeneration process is restarted when you change the forecast generation and display settings. The regeneration process can be time-consuming if your org has many accounts. Before making any changes, make sure to check your in-app notifications for any account forecast regeneration in-progress.
- The Account Product Period Forecasting object fields are of type double Number (18,0) with no precision defined at the API level. The data display is up to 2 decimal places as defined by the platform at the UI level.
- After rollover or recalculation of account forecasts at the end of a month, the forecasts for some accounts can show the same period multiple times. As a workaround, regenerate the forecasts for the affected accounts.
- If you expire an Account Forecast record, the associated Account Product Period Forecast records don’t become inactive. To get a list of all active Account Product Period Forecast records, make sure that you get only the Account Product Period Forecast records that are linked to an Account Forecast record with Active status.
- Account forecasts are regenerated when you change the generation and display settings. If you regenerate account forecasts, the forecast data for manually added products and any adjustments are lost. To ensure that the forecast data for manually added products is included, create an opportunity, order, or sales agreement for those products. Alternatively, manually add the products and adjustments again.
- We recommend not changing the API names of custom fields in use in custom metrics in the Account Product Forecast and Account Product Period Forecast objects. Remove the mapping between the custom fields before changing their API names.
- Any custom validation rules and triggers added on your account forecasting objects can interfere with the account forecast generation process. If the forecast generation for your accounts fails, disable the custom rules and triggers and then try generating forecasts.
- If you change your personal language or your org's standard language, then in the forecasts table, these column headers are changed to the new language: Product Name, Metric, and Total. The standard metric names are changed to the new language, but the custom metric names won't be changed to the new language. For existing forecasts, the forecast period names won't be changed to the new language. If you generate forecasts after changing the language, then the forecast period names will be in the new language. The name of a product shown in the forecasts table is determined by the Name field in that product's record.

#### See Also

- [Account Forecasting Usage and Limits](https://help.salesforce.com/s/articleView?id=ind.admin_account_forecasting_usage.htm&release=264.0.0&type=5 "You can view the data volume used and number of times certain operations have run for account forecasts in your Salesforce org. Compare this usage with the defined limits by checking the percentage of the limit used. You can ensure optimal performance of your Salesforce org by reviewing these details periodically.")
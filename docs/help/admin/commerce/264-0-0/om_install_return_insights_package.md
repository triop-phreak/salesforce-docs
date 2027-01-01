---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42e806e0d9e6cccc34ae79e928047723d3c51728bcaf898e4f5be49396c49e6d
title: Install Return Insights Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_install_return_insights_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_install_return_insights_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d34d240dc40fbba8dcdfa90c1dc8f047e0628136008080710dfb3dd599e1ec3a
description: After Data 360 and Einstein are configured on your site, install the Return Insights package.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Install Return Insights Package

After Data 360 and Einstein are configured on your site, install the Return Insights package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. Install the [Return Insights package](http://sfdc.co/ReturnInsights).
2. Set the Analyze Returns tab to visible.
    1. From Setup, in the Quick Find box, find and select **Profiles**.
    2. Select a profile with access to the Return Insights tab, such as System Administrator.
    3. Click **Edit**.
    4. Set the Return Insights tab default to **On**.
    5. Click **Save**.
3. Add the Return Insights tab to the Order Management console.
    1. From the App Launcher, find and select **Order Management**.
    2. Open the arrow menu for Order Summary Tab and click **Edit**.
    3. In Search, enter Return Insights.
    4. Click **Add** and then **Save**.

#### See Also

- [Return Insights Overview](https://help.salesforce.com/s/articleView?id=commerce.om_return_insights.htm&release=264.0.0&type=5 "Use Einstein to identify products with high return rates and analyze the reasons that customers are retuning them.")
- [Return Insights Setup](https://help.salesforce.com/s/articleView?id=commerce.om_return_insights_setup.htm&release=264.0.0&type=5 "You can complete most of the initial Einstein configuration using the Data 360 Setup Guide.")
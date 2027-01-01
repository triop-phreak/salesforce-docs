---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 050439b87cceb847e045c37a2abf274bfeffcf9879ae1f323ffb19c9dcc14048
title: Manage Site Taxes in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_managing_site_taxes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_managing_site_taxes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bb10df501d5e7b482c41338ac6c9e48dcdb7c7f1dd5e70eb8ad5d63c490df60
description: The site taxation policy determines whether the site treats product and other prices as gross or net prices. Changing the policy of a live site doesn't update existing baskets or orders.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Site Taxes in B2C Commerce

The site taxation policy determines whether the site treats product and other prices as gross or net prices. Changing the policy of a live site doesn't update existing baskets or orders.

Before you ask B2C Commerce Support to change this preference, update all your prices to match the preferred tax policy.

You can:

- Upload tax tables from another system
- See how tax calculations can significantly impact the B2C Commerce subscription fees that you pay
- Implement item-level price adjustments
- Understand VAT Implications

Developer documentation and reference materials are available in English only. Refer to the English-language Infocenter to access this information.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** **Ordering** | **Taxation**.
2. On the Taxation Settings page, configure site preferences as follows: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <td style="vertical-align:top;" headers="d79579e81-option" id="d79579e85">Taxation Policy</td>


            <td style="vertical-align:top;" headers="d79579e81-desc d79579e85">Determines whether the site treats product and service prices as gross or
              net prices. This policy is configured at site creation, and only B2C Commerce
              Support can change it. Changing the policy of a live site affects existing
              baskets and orders. Before you ask Support to change it, review <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_managing_site_taxes.htm&amp;release=264.0.0&amp;type=5">Before You Ask Support to Change the Taxation
                Policy</a>.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d79579e81-option" id="d79579e98">Map Address To</td>


            <td style="vertical-align:top;" headers="d79579e81-desc d79579e98">
              <p>Determines how Salesforce B2C Commerce looks up tax jurisdictions based
                on a customer shipping address.</p>
              <p>If set to <em>Jurisdiction ID,</em> B2C
                Commerce matches the address attribute configured with Address Mapping 1
                against the ID of your jurisdictions.</p>
              <p>If set to <em>Jurisdiction
                  Mappings,</em> B2C Commerce matches the address attributes configured with
                Address Mapping 1 and Address Mapping 2 against the jurisdiction mappings
                configured for your site.</p>
            </td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d79579e81-option" id="d79579e118">Address Mapping 1</td>


            <td style="vertical-align:top;" headers="d79579e81-desc d79579e118">
              <p>Use to select which address attributes are used to determine a tax
                jurisdiction.</p>
              <p>For <em>Address Mapping 1,</em> you can select Country,
                State, or Zip.</p>
              <p>For <em>Address Mapping 2,</em> you can define a
                combination of attributes such as Country/State or Country/Zip.</p>
            </td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d79579e81-option" id="d79579e138">Address Mapping 2</td>


            <td style="vertical-align:top;" headers="d79579e81-desc d79579e138">If the <em>Map Address To</em> setting is <em>Jurisdiction ID,</em> B2C
              Commerce automatically sets <em>Address Mapping 2</em> to <em>not
                used.</em></td>

          </tr>
        </tbody></table>
3. On the Tax Classes tab, you can:
    
    - Create a tax class for your site.
    - Set a tax class to be the default tax class. This tax class is used for products and services that are not assigned to a particular tax class.
    - Delete a tax class.
4. On the Tax Jurisdictions tab, specify tax jurisdictions for your site.
    
    When tax jurisdictions are determined based on jurisdiction mappings, B2C Commerce tries to find a jurisdiction for the combination of Address Mapping Attribute 1 (for example, _state_) and Mapping Attribute 2 (for example, _zip_). If no specific jurisdiction can be found, the system falls back to a jurisdiction represented by just Mapping Attribute 1 (for example, _state_). If it can't find a jurisdiction for this mapping, it returns the default jurisdiction.
    
    - Create a tax jurisdiction.
    - Set a tax jurisdiction to the default tax class.
    - Delete one or more tax jurisdictions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Large number of unnecessary tax classes and jurisdictions can exceed the 10 MB limit of Internet Store Markup Language (ISML) template. Exceeding the 10 MB limit causes the TaxRate page to result in an error.
5. On the Tax Rates tab, specify tax rates for your site. On this page, you define the tax rates for any combination of tax class and tax jurisdiction.
    
    - Enter the _exempt_ tax rate for tax class/tax jurisdiction combinations.
    - Enter the _standard_ tax rate for tax class/tax jurisdiction combinations.

**Before You Ask Support to Change the Taxation Policy**

Changing the taxation policy doesn't update existing baskets or orders.

**Baskets in progress.** Each product line item keeps the taxation policy that was active when it was added to the basket. Products that were added before the change keep the old policy until the basket expires (see the **Basket Lifetimes** setting in [Configure Basket Preferences](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_basket_preferences.htm&release=264.0.0&type=5 "Configurable basket settings include persistence across B2C Commerce shopper sessions, the treatment of duplicate product line items, and the maximum number of product line items per basket. These preferences are site-specific, and a customized storefront doesn’t necessarily evaluate them.")) or is removed, and orders placed from these baskets contain line items calculated with the old policy. Products added after the change, shipping, and order-level price adjustments use the new policy.

**Order data.** Orders don't store the taxation policy that applied when they were placed. Order exports, the B2C Commerce APIs, and Business Manager show the current site policy for every order, so for orders placed before the change, prices that depend on the policy can show net instead of gross amounts, or the reverse. The order total and the payment amounts don't change.

**Downstream systems.** After the change, make sure that downstream systems don't rely on the order-level taxation value for orders placed before the change. Examples include an order management system (OMS) or an enterprise resource planning (ERP) system.

#### See Also

- [Configure Basket Preferences](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_basket_preferences.htm&release=264.0.0&type=5 "Configurable basket settings include persistence across B2C Commerce shopper sessions, the treatment of duplicate product line items, and the maximum number of product line items per basket. These preferences are site-specific, and a customized storefront doesn’t necessarily evaluate them.")
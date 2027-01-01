---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4de0c72e212f646486c64a800e7f2c04a012bed140651c429ded7f5ce8dabe4
title: View License Utilization in Digital Wallet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_license_utilization.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1ea41c1c3fe7ddadb920806f4f293b1b0d2101a2a9815b4a7c6d4e82ee99bb9
description: License Utilization is your one-stop hub for viewing your seat-based licenses information in Digital Wallet. License Utilization provides a clear, unified picture of the products you’ve purchased and their corresponding licenses. It provides accurate, real-time data, in a single, trusted place. All license data, including metrics, percentages, and totals, pertain to the org where you’re viewing the license information.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# View License Utilization in Digital Wallet

License Utilization is your one-stop hub for viewing your seat-based licenses information in Digital Wallet. License Utilization provides a clear, unified picture of the products you’ve purchased and their corresponding licenses. It provides accurate, real-time data, in a single, trusted place. All license data, including metrics, percentages, and totals, pertain to the org where you’re viewing the license information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6282e67">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6282e67 ">To access Digital Wallet License Utilization:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6282e67 ">View License Utilization </td>

        </tr>
      </tbody>
    </table>

The license information that you see updates in real-time and reflects what’s currently provisioned to this org. Every time you refresh the page, the license data updates. In rare cases, you can see a discrepancy between the total license provisioned and the total licenses purchases. This discrepancy is likely due to a delay in processing a renewal order. Your Salesforce account executive can answer any questions.

For information on the terms used in License Utilization, see Salesforce Help: [Digital Wallet Glossary of Terms](https://help.salesforce.com/s/articleView?id=xcloud.wallet_glossary.htm&release=264.0.0&type=5 "Review Digital Wallet’s key terms to help you understand your consumption data in Digital Wallet’s interface.").

## License Utilization Permissions

You have access if you're a Salesforce admin and your org has at least one product sold directly from Salesforce and provisioned to a `force.com` tenant. To grant access to other users, give them the “View License Utilization” user permission in a custom profile or permission set in Setup.

- For a list of permissions to access other Digital Wallet features, see Salesforce Help: [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.").
- For more information about which Salesforce products are considered `force.com` tenants, contact your account executive.

## What Products and Licenses Are Supported?

You can view license utilization information in Digital Wallet for all products that are sold directly from Salesforce and provisioned to the customer's `force.com` tenant, including edition and add-on products. We show license information for only user licenses and permission set licenses. We always show the latest product and license names. Contact your account executive if you have any questions about product name changes.

We don’t support:

- Products that are sold and provisioned to other tenants, for example, MuleSoft, Tableau, Heroku, ExactTarget, and so on. These products have separate methods for viewing license information.
- Licenses that are purchased from independent software vendor (ISV) partners or third parties.
- Platform licenses and user feature licenses.

## Access License Utilization in Digital Wallet

Active production orgs include License Utilization. You can’t access License Utilization from a sandbox, trial org, or demo org.

From the App Launcher, find and select **Digital Wallet**, then select **License Utilization**.

If you don’t see License Utilization, check its visibility settings. This scenario can occur if you have users assigned to a custom profile. See “Tab Visibility for Digital Wallet Tabs” in Salesforce Help: [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.") for more details.

In License Utilization, you see a breakdown of licenses by product name and the specific licenses associated with it. The product name matches what you see on the order forms and contracts, including the Salesforce Enterprise License Agreement (SELA). You can easily monitor and manage usage. For each license, you see key metrics, such as total licenses provisioned, how many licenses are assigned, and how many licenses are remaining.

![License Utilization lists all force.com tenant products and how many licenses are assigned, are remaining, and so on.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-license-utilization.png)

If you see a value in the Product Quantity column, it means that you purchased more than one of the same Salesforce products (SKU). You can associate the number of licenses provisioned to how many units you purchased (1). See “How Product Quantity Works” for more information.

It’s common for orgs to have dozens of products and hundreds of licenses. Enhanced search (2) and filter (3) capabilities enable you to focus on a subset of products and licenses to easily find the information you want. See “Pinpoint Specific Licenses with Search and Filter” for more information.

License information is updated in real-time and is aggregated per org. Expand a product node to view the specific license information for it. With License Utilization, you can move past the challenges of gathering fragmented license data. Instead, you can focus on analyzing current trends, proactively managing license usage, optimizing spending, and planning for future needs.

## Pinpoint Specific Licenses with Search and Filter

You can use the search or filter separately, or both features together to quickly find specific license information.

- Use search to narrow the results based on product or license name.
- Create a filter to narrow the listed licenses by using criteria such as product name, license name, and license type.

If you use both search and a filter, the filter takes precedence. If you define a filter, search returns only results in the context of that filter.

## How Product Quantity Works

For example, you purchased a product called Product A. Product A includes these licenses:

- License A (5)
- License B (2)
- License C (1)

If you purchase 10 units of Product A, the License Utilization page shows 10 for Product Quantity and the total number of provisioned licenses for all 10 units:

- License A: 5 × 10 = 50
- License B: 2 × 10 = 20
- License C: 1 × 10 = 10

For information on how a reduction order affects the value in the Quantity field, see “If the License Is Obtained Through Multiple Products.”

## If the License Is Obtained Through Multiple Products

It’s common for multiple products to include the same license. In this case, License Utilization doesn’t differentiate among the number of licenses obtained through each product. Instead, it shows the total number of licenses provisioned across all products that include the license.

For example, if Product A provides 500 Chatter External licenses and Product B provides 1,000, License Utilization shows the same total of 1,500 Licenses Provisioned under both products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_note.png)

Note Some licenses function as enablement licenses rather than licenses assigned to individual users. These licenses typically act as an on/off switch for an admin to turn on product capabilities for the org. As a result, purchasing hundreds or thousands of product units can provision only a small amount of these licenses. In these cases, a low Licenses Provisioned value is expected and doesn’t indicate missing licenses.

Because Product Quantity reflects the aggregated quantity of an individual product across addition and reduction orders, it doesn’t always match the value indicated in the Licenses Provisioned field. The Licenses Provision value reflects the current total quantity of a license provisioned to the org. A reduction order for one product can reduce the total quantity of a shared license without changing the quantity of another product.

In this example, Product A includes 10 licenses of License X, and Product B includes 15 licenses of the same type. A subsequent reduction order decreases Product B and its contribution to License X by 8. The org now has 17 licenses of License X: 10 from Product A and 7 from Product B. Because License X is included with both products, License Utilization shows the total of 17 Licenses Provisioned under both Product A and Product B.

   
| Product | Order Activity | Product Quantity Change | Effect on License X |
| --- | --- | --- | --- |
| A | Purchase | +10 | +10 |
| B | Purchase | +15 | +15 |
| B | Reduction order | \-8 | \-8 |
| Current total |   | 17 | 17 |

- **[Export License Utilization Data](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_export.htm&release=264.0.0&type=5)**  
    Export your license utilization data to a CSV file to review it holistically or analyze it in an external tool.

#### See Also

- [_Salesforce Help_: Licenses Overview](https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&language=en_US)
- [_Salesforce Help_: Transition from Salesforce Classic to Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.lex_transition_from_classic.htm&language=en_US)
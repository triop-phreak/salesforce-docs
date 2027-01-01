---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 719a16e6824497133181109b483c5d1a637d8094dc5c87731923ff90967427bb
title: Customize Solution Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/customize_solsettings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.customize_solsettings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b6c93e1824c8be6b60189d7d7dd3c1e8b6de081768e07bb660ab569bf37ef00
description: You can customize Solution settings like Solution browsing and enable translation into multiple languages.
products:
  - Service Cloud
release: "264"
---
# Customize Solution Settings

You can customize Solution settings like Solution browsing and enable translation into multiple languages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d21127e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21127e55 ">To change solution settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21127e55 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To customize solution settings:

1. From Setup, enter Solution Settings in the Quick Find box, then select **Solution Settings**.
2. Click **Edit**.
3. Select Enable Solution Browsing to turn on the ability to browse for and find solutions by category.
4. Select Enable Multilingual Solutions to turn on the ability for users to translate solutions into multiple languages.
    
    This setting enables solution browsing on the Solutions tab, Customer Portal, and when solving a case.
    
    You can deselect the Enable Multilingual Solutions checkbox at any time, but deselecting it removes all associations between master and translated solutions and automatically disables the Enable Multilingual Solution Search in Self Service Portal and Enable Multilingual Solution Search for Public Solutions settings. If you select the Enable Multilingual Solutions checkbox again, the associations between master and translated solutions are restored.
5. Select Enable Multilingual Solution Search in Self-Service Portal to add a language drop-down list to the Self-Service portal that automatically restricts search results to solutions that match the Self-Service portal user’s language. From the language drop-down list, Self-Service portal users can choose whether to search for solutions in a specific language or any language supported by Salesforce.
    
    Deselecting this checkbox removes the language drop-down list from the Self-Service portal, and search results include solutions in all languages, regardless of the Self-Service portal user's language.
6. Select Enable Multilingual Solution Search for Public Solutions to add a language drop-down list to public solutions so that public solutions users can choose which language to search for solutions. From the language drop-down list, public solutions users can choose whether to search for solutions in a specific language or any language supported by Salesforce.
    
    Deselecting this checkbox removes the language drop-down list from public solutions, and search results include solutions in all languages.
7. Select Enable HTML Solutions to create and display solutions in HTML. When enabled, solutions appear in HTML in Salesforce, public solutions, Self-Service portal, and Salesforce Customer Portal. Using [HTML Solutions](https://help.salesforce.com/s/articleView?id=service.sol_html_def.htm&release=264.0.0&type=5 "HTML solutions provide a more flexible way to create solutions, by allowing you to easily format paragraphs, and insert images and links. Using HTML solutions, you create solutions with an HTML editor and display those solutions to users in Salesforce, the Self-Service portal, the Customer Portal, and as public solutions.") allows users to easily format solution details by changing fonts and colors, and adding images and hyperlinks.
    
    Once you select Enable HTML Solutions, you cannot disable it.
8. Select Solution Summary to display up to 150 characters of the solution details in the solution search results. Deselecting this checkbox removes the solution summary from the results.
9. Select Inline Category Breadcrumbs to display up to 150 characters of the breadcrumb trail of categories to which the solution belongs in the search results. Deselecting this checkbox removes the breadcrumbs from the results.
10. Click **Save**.
11. To enable solution browsing by customers in public solutions or your Self-Service portal, see [Enabling Public Solutions](https://help.salesforce.com/s/articleView?id=service.customize_publicsolutions.htm&release=264.0.0&type=5 "Using the Solutions tab, your customer support team can create solutions that people outside of your organization may find helpful. Using HTML code supplied by Salesforce, and with the help of your website administrator, you can add a search box and button to your website that allows your customers to search for solutions. This functionality is known as Public Solutions.") and [Enable Self-Service Features and Settings](https://help.salesforce.com/s/articleView?id=service.customize_selfserviceenable.htm&release=264.0.0&type=5 "Customize Self-Service by enabling features and settings.").
    
    In addition, you can customize the top-level category accessible by public solutions and Self-Service users. You do not need to modify this setting if you want customers to view all categories and all solutions that are visible in the Self-Service portal or visible in public solutions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Starting with Spring ’12, the Self-Service portal isn’t available for new Salesforce orgs. Existing orgs continue to have access to the Self-Service portal.

#### See Also

- [Categorize Solutions](https://help.salesforce.com/s/articleView?id=service.sol_category.htm&release=264.0.0&type=5 "Use solution categories to group similar solutions together. Each solution can belong to more than one category.")
- [Solution Categories](https://help.salesforce.com/s/articleView?id=service.customize_category.htm&release=264.0.0&type=5 "Create solution categories so that users can group similar solutions together. Once your solutions are categorized, users can browse for and find solutions by category from the Solutions tab or when solving a case.")
- [Enable Multilingual Solutions](https://help.salesforce.com/s/articleView?id=service.sol_enable_translate.htm&release=264.0.0&type=5 "You can turn on multilingual solutions so users have the ability to translate solutions into multiple languages.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c32074d18ef20d4dac6a8217b4209ee2a82490891461b6456262207760084658
title: Give Reviewers a Unified View of a Business or Applicant’s Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_task_view_setup_unified_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_task_view_setup_unified_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5ee9570e0797b658ffaeedf0f80ba250cf1b9ce831b3168e4846e3390aa0cfc
description: Give users a complete view into the records that are related to a license or permit application, a public complaint, or an account by using the Hierarchical View component.
products:
  - Public Sector
release: "264"
---
# Give Reviewers a Unified View of a Business or Applicant’s Records

Give users a complete view into the records that are related to a license or permit application, a public complaint, or an account by using the Hierarchical View component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73596e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73596e63 ">To edit Lightning record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73596e63 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73596e63 ">To access business license applications:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73596e63 ">Public Sector Access</td>

          </tr>
        </tbody>
      </table>

Hierarchical View is a Lightning web component that provides a structured, cascading view of related records. Add the component to a record page to save users from having to successively click through related records and navigate multiple tabs to gain context for a constituent and their license and permit applications. You can also use Hierarchical View to show caseworkers all of the investigations, violations, and enforcement actions for a complaint or account so that they can more easily make decisions about case proceedings and benefits. With the Hierarchical View component, you can show up to four levels of related records in a single, unified view.

The Hierarchical View component supports these objects.

- Account
- Assessment Indicator Value
- Assessment Task
- Authorization Application Place
- Authorization Location Access Schedule
- Business License Application
- Individual Application
- Inspection Assessment Indicator
- Public Complaint
- Regulatory Code Violation
- Regulatory Transaction Fee
- Regulatory Transaction Fee Item
- Violation Enforcement Action
- Visit
- Custom objects, except custom objects that contain polymorphic lookup fields

Say, for example, that you want application reviewers to see a unified view of records related to business license applications. Business license applications typically require an inspection visit to ensure regulatory code compliance. At the visit, the inspector records regulatory code violations, which result in violation enforcement actions such as regulatory transaction fees. For this scenario, create a hierarchical view on business license applications that shows these ordered, nested related lists:

- the application’s related visits
- each visit's related code violations
- each code violation’s related enforcement actions
- each enforcement action’s related fees

![The Unified View component on a business license application page that shows related visits, regulatory code violations, enforcement actions, and transaction fees](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_unified_view.png)

First, make sure that each object has the necessary related list on its record pages, and that each related list shows the fields that you want in the hierarchical view. For example, make sure that business license application pages have a Visits related list, and that visit pages have a Regulatory Code Violations related list. For instructions, see [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?language=en_US&id=sf.layouts_customize_ple.htm&type=5) and [Customize Related Lists](https://help.salesforce.com/s/articleView?id=platform.customizing_related_lists.htm&type=5&language=en_US).

Then, add the Hierarchical View component to a Lightning record page and define the levels of the hierarchy. Here’s how to create a unified hierarchical view on business license applications.

1. In the License and Permit Management app, from the app navigation menu, select **Business License Applications**.
2. Select a record.
3. Click ![The Setup icon, a gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/setup_icon.png), and then select **Edit Page**.
4. Select a tabbed component such as the component with the Related and Details tabs, and in the properties panel, click **Add Tab**.
5. Make it a custom tab and, for Custom Label, enter a name. For example, enter Unified View.
6. Select the tab and drag the **Hierarchical View** component to it.
7. Define up to four levels of related lists to show in the component.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)
    
    Important For each level, you can select only related lists that are on the page layout of the object on the next-highest level.
    
    1. Select an object for the first level of the hierarchy. For a business license application, for example, select **Visits**.
    2. Select an object for the second level of the hierarchy. For a business license application, for example, select **Regulatory Code Violations**.
    3. Select objects for the third level of the hierarchy. For a business license application, for example, select **Violation Enforcement Actions** or **Regulatory Transaction Fees**.
8. Enter the number of records to show for the first three levels of the hierarchy.
9. Save your changes and activate the page.
10. For regulatory inspections, configure these additional hierarchical views.
    
        
    | Object | First-Level Related List | Second-Level Related List | Third-Level Related List | Fourth-Level Related List |
    | --- | --- | --- | --- | --- |
    | Account - Unified View tab | Business License Applications | Visits | Regulatory Code Violations | Violation Enforcement Actions |
    | Account - Fees tab | Regulatory Transaction Fees | Regulatory Transaction Fee Items |   |   |
    | Business License Application - Fees tab | Regulatory Transaction Fees | Regulatory Transaction Fee Items |   |   |
    | Individual Application - Unified View tab | Visits | Regulatory Code Violations | Violation Enforcement Actions |   |
    | Individual Application - Fees tab | Regulatory Transaction Fees | Regulatory Transaction Fee Items |   |   |
    | Public Complaint | Visits | Regulatory Code Violations | Violation Enforcement Actions |   |

#### See Also

- [Understanding Relationship Fields and Polymorphic Fields](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_relationships_and_polymorph_keys.htm)
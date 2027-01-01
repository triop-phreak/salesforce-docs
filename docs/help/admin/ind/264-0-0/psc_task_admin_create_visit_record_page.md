---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8859eeb6c9350513bac37e80f8149bb039e993967c6d4b573334c5c794353df9
title: Customize the Visit Lightning Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_task_admin_create_visit_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_task_admin_create_visit_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a522311e3359d10b9a9d0177f3a753ee42e7de61cbd16a68aa622133ecebfbca
description: Help inspectors, compliance officers, and caseworkers conduct efficient visits with a custom Lightning record page that includes essential actions, important details, and useful tabs and related lists.
products:
  - Public Sector
release: "264"
---
# Customize the Visit Lightning Record Page

Help inspectors, compliance officers, and caseworkers conduct efficient visits with a custom Lightning record page that includes essential actions, important details, and useful tabs and related lists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14095e64">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14095e64 ">To edit Lightning pages in Lightning App Builder:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14095e64 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

Public Sector includes these Lightning components to enable inspectors, compliance officers, and caseworkers to conduct inspection visits.

Inspection Actions

Shows Start Visit and End Visit buttons as well as the time elapsed for the inspection.

Inspection Details

Shows fields from the Visit object, including Location Name, Scheduled Time, Person to Visit, Address, and Inspection Type.

Inspection Tab Container

Includes tabs for Tasks, Notes, and Details as well as a progress ring.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note The landing page of the Public Sector: Inspection Management mobile app is not customizable.

Create two custom visit Lightning record pages, one for the desktop and one for mobile, that include the components. The desktop version supports a unified hierarchical view of records related to license and permit applications, public complaints, and accounts. The mobile version is designed solely for inspectors in the field and doesn't include the Hierarchical View component.

## Customize the Visit Lightning Record Page for the Desktop

Add the inspection components to a visit Lightning page that also supports a unified hierarchical view.

1. From Setup, in Object Manager, select **Visit**.
2. Click **Lightning Record Pages** and then click **Visit Record Page**.
3. Click **Edit**.
4. Drag the **Inspection Details** component to the page canvas. With the component selected, in the Properties pane, review the Inspection Details Fields. Click **Select** to add or remove fields.
5. Drag the **Inspection Actions** component to the page canvas.
6. Drag the **Inspection Tab Container** component to the page canvas. If you don’t want to show the progress ring on the page, in the Properties pane, deselect **Show progress ring**.
7. Drag the **Action Plan List** component to the page canvas.
8. Add two Hierarchical View components to the page.
    1. Drag the **Tabs** component to the page canvas and add two tabs to it.
    2. Make them custom tabs and, for Custom Label, name one Unified View and name the other Fees.
    3. Drag the **Hierarchical View** component to each of the new tabs.
    4. Specify two levels of related lists for the new tabs.
        
          
        | Tab | First-Level Related List | Second-Level Related List |
        | --- | --- | --- |
        | Unified View | Regulatory Code Violations | Violation Enforcement Actions |
        | Fees | Regulatory Transaction Fees | Regulatory Transaction Fee Items |
9. Save your changes and activate the page. Assign it as the org default for desktop.

## Customize the Visit Lightning Record Page for Mobile

Create a version of the visit Lightning page that contains only the components that inspectors need to conduct a visit, and make it the default page for phone.

1. From Setup, in Object Manager, select **Visit**.
2. Click **Lightning Record Pages** and then click **Visit Record Page**.
3. Click **Clone**.
4. In the page properties, change the label to Visit Page Mobile.
5. Remove any elements that inspectors don't need. For example, remove the highlights panel, and if it's on the page, remove the Hierarchical View component.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note Keep the Regulatory Code Violations related list component.
6. Save your changes and activate the page. Assign it as the org default for phone.

#### See Also

- [Give Reviewers a Unified View of a Business or Applicant’s Records](https://help.salesforce.com/s/articleView?id=ind.psc_admin_task_view_setup_unified_view.htm&release=264.0.0&type=5 "Give users a complete view into the records that are related to a license or permit application, a public complaint, or an account by using the Hierarchical View component.")
- [Inspections Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_inspections_prerequisites.htm&release=264.0.0&type=5 "Before you set up inspections in Public Sector, complete the prerequisites.")
- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 538c41ba5657c1c01f85e62e1ebca5248cbff56eeb3ddd4ba85e415c44bb55bb
title: Considerations for Designing Your Financial Services Cloud Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_impl_design_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_impl_design_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6851f3d047e1374087828939a90cca9a942cc099682838d0ecc41765cc813712
description: Plan ahead to make the transition easier for your user teams, partners, and clients. To ensure successful launch and adoption, determine how you want to support client interactions and services.
products:
  - Financial Services
release: "264"
---
# Considerations for Designing Your Financial Services Cloud Implementation

Plan ahead to make the transition easier for your user teams, partners, and clients. To ensure successful launch and adoption, determine how you want to support client interactions and services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

You can implement Financial Services Cloud in a new Salesforce org or an existing org. Work with your Salesforce team to determine the best option for your company.

- Review the out-of-the-box capabilities and compare them to your current needs. How do you want to change the default configurations? Evaluate the modifications to fields, picklists, layouts, and other features that are required to support your business processes.
- Plan for integrations with transactional systems, external data sources, custodians, and any other platform.
- Estimate the size of your user base and determine your licensing requirements.
- Determine if any limits or limitations affect your implementation.
- If you are using Salesforce Go to discover and set up new features, it is important to note that Salesforce Go doesn't separate restricted-use subscriptions from unrestricted ones within the system. Any limitations for restricted subscriptions are defined in your contract and are not automatically enforced by the service. You are responsible for managing user access and ensuring these contractual restrictions are adhered to.
- Before you enable a new feature from Salesforce Go, manually review and identify any potential impact on your existing Salesforce customizations. Identifying any potential impact is especially important if you have installed the Financial Services Cloud managed package and are considering implementing the Financial Account Management feature or Group Membership and Households feature using the Financial Account Standard Data Model.

## Considerations for Adopting Salesforce Standard Features

If you’re an existing Financial Services Cloud user, you can continue to use the managed package features. Salesforce hasn’t yet decided about the end of life for the managed package. However, it’s recommended that you evaluate the standard financial account data model and assess the transition path to ensure alignment with the Salesforce standard platform.

If you’re a new Financial Services Cloud user, Salesforce recommends that you use the standard features and minimize the use of managed package features to align with Salesforce strategy about standard platform features. If there are features in the package that you want to use, reach out to your account team.

Here are a few migration guidelines

- Review the new features and consider whether it’s worth switching from the managed package to standard features.
- Before you decide to migrate, it’s important to thoroughly understand the similarities and differences between the standard and managed package features that are available in both.
- If you decide to migrate from the managed package data model to the standard data model:
    - Consider all the dependencies, such as independent software vendors (ISVs) or partner apps on your existing data model.
    - Plan any metadata or data migration and thoroughly test them in your sandbox, and [review these considerations](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_object_considerations.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important Salesforce doesn’t recommend uninstalling the managed package.

## Managed Package and Standard Features

The table lists the Financial Services Cloud features and indicates if a feature is available only in the managed package or is available only as a standard feature or both.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The Financial Services Cloud (FSC) managed package comes with various components like custom fields, permission sets, profiles, layouts, triggers, and custom settings. While many of these components are unique to the package, some custom fields are now standard in FSC. Any custom components from the package without a standard FSC equivalent will need to be recreated during your customization.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32894e171">Feature Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32894e174">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32894e177">Standard</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32894e180">MANAGED PACKAGE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature Area" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d32894e171 ">Client Management and Engagement</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e174 ">360 View</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e177 ">Yes</td>

            <td data-label="MANAGED PACKAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e180 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e174 ">Group Membership and Households</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e177 ">Yes</td>

            <td data-label="MANAGED PACKAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e180 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e174 ">Goals</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e177 ">Yes</td>

            <td data-label="MANAGED PACKAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e180 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e174 ">Referrals</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e177 ">No</td>

            <td data-label="MANAGED PACKAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e180 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e174 ">Record Rollups</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e177 ">Yes</td>

            <td data-label="MANAGED PACKAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e180 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e174 ">Summary Rollup</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e177 ">Yes</td>

            <td data-label="MANAGED PACKAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e180 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature Area" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d32894e171 ">Financial Account Management</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e174 ">Financial Account and related objects</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e177 ">Yes</td>

            <td data-label="MANAGED PACKAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e180 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e174 ">Financial Holdings</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e177 ">Yes</td>

            <td data-label="MANAGED PACKAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e180 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e174 ">Financial Accounts 360 Component</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e177 ">Yes</td>

            <td data-label="MANAGED PACKAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e180 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e174 ">Retail Banking Console, Wealth Management, and Corporate Investment
              Banking</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e177 ">Yes</td>

            <td data-label="MANAGED PACKAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e180 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature Area" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d32894e171 ">Data and Analytics</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e174 ">CRMA Analytics Templates</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e177 ">Partial</td>

            <td data-label="MANAGED PACKAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e180 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e174 ">Reports (Advisor Reports, Top Referrals, and so on)</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e177 ">No</td>

            <td data-label="MANAGED PACKAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e180 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e174 "><samp class="parmname">Data 360</samp> for FSC Data Kit</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e177 ">Partial</td>

            <td data-label="MANAGED PACKAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e180 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e171 ">Integrations and Extensibility</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e174 ">Household API</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e177 ">Partial</td>

            <td data-label="MANAGED PACKAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e180 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e171 ">Service Process Automation</td>

            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e174 ">Prebuilt Service Process Defintions</td>

            <td data-label="Standard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e177 ">Yes</td>

            <td data-label="MANAGED PACKAGE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32894e180 ">Yes</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Financial Services Cloud Availability and Limitations](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_gaps_limitations.htm&release=264.0.0&type=5 "Financial Services Cloud works differently from other Salesforce features. Learn about the issues to expect as you implement the app and as your users start to work in it.")
- [_Salesforce Help_: Protect Your Salesforce Organization](https://help.salesforce.com/s/articleView?id=xcloud.security_overview.htm&type=5&language=en_US)
- [_Salesforce Help_: What Determines Field Access?](https://help.salesforce.com/s/articleView?id=platform.customize_fieldaccess.htm&type=5&language=en_US)
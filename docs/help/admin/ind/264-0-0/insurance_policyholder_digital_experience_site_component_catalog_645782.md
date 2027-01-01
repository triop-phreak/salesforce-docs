---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5747acd35cbc4a163e3e24334f2fdf1c306dade047e9c07599ecf3f4d7f5f10a
title: Policyholder Digital Experience Site Component Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policyholder_digital_experience_site_component_catalog_645782.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policyholder_digital_experience_site_component_catalog_645782.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fc18ea558123249ae2ccefa2cbb30bdbde2c2a2fd6138e0b55a0e4092bff77b
description: The Policyholder site contains a bunch of components to get you started with providing your policyholders with functionality they can use to self-manage some parts of their policies.
products:
  - Insurance
release: "264"
---
# Policyholder Digital Experience Site Component Catalog

The Policyholder site contains a bunch of components to get you started with providing your policyholders with functionality they can use to self-manage some parts of their policies.

These components are FlexCard based. They are created for use in the Policyholder site. These components are made with FlexCards that you can customize and activate to compile Lightning web components for use on the site.

Some of these components call data sources, such as:

- Omnistudio Data Mappers
- Integrations Procedures
- Insurance Services

All of these data sources come out-of-the-box with Vlocity Insurance. The data sources are listed in the tables below.

Additionally, some components use Einstein Strategy Services which you need to configure for your org. Learn more about Einstein Strategy Services [here](https://help.salesforce.com/articleview?id=https://help.salesforce.com/s/.htm&type=5).

## Policyholder Home Page

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d24500e81">
              <p style="margin-bottom:0;">Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d24500e87">
              <p style="margin-bottom:0;">Designed for Desktop, Mobile or Both?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d24500e93">
              <p style="margin-bottom:0;">Data Source Called</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d24500e99">
              <p style="margin-bottom:0;">What it Does</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_actions_component_646375.htm&amp;release=264.0.0&amp;type=5" title="Quickly provide your Policyholder site users with links to common account management tasks with the Insurance Account Actions component.">Insurance Account Actions Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Desktop</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Quickly provide your Policyholder site users with links to common account management tasks with the Insurance Account Actions component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_account_actions_component_646299.htm&amp;release=264.0.0&amp;type=5" title="Quickly provide your mobile Policyholder site users with links to common account management tasks with the Mobile Insurance Account Actions component. The Mobile Insurance Account Actions component sits inside of the Mobile Insurance Header component.">Mobile Insurance Account Actions Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Mobile</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Quickly provide your mobile Policyholder site users with links to common account management tasks with the Mobile Insurance Account Actions component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_articles_component_646460.htm&amp;release=264.0.0&amp;type=5" title="Show your Policyholder site users interesting and relevant articles to help keep them up-to-date on the latest news about your company with the Insurance Articles Component.">Insurance Articles Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">Data source called in child component</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Show your Policyholder site users interesting and relevant articles to help keep them up-to-date on the latest news about your company with the Insurance Articles Component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_articles_child_component_646525.htm&amp;release=264.0.0&amp;type=5" title="Show your Policyholder site users articles that they might find helpful and interesting with the Insurance Articles Child component. It's a child component that sits inside of the Insurance Articles container component.">Insurance Articles Child Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p>Einstein Strategy Service:</p>
              <p style="margin-bottom:0;">getNBARecommendations</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Show your Policyholder site users articles that they might find helpful and interesting with the Insurance Articles Child component. It's a child component that sits inside of the Insurance Articles container component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_footer_component_647161.htm&amp;release=264.0.0&amp;type=5" title="Provide your Policyholder site users with links to helpful resources with the Insurance Footer component. We have included placeholder links that you can replace with your own links.">Insurance Footer Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Desktop</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Provide your Policyholder site users with links to helpful resources with the Insurance Footer component. We have included placeholder links that you can replace with your own links.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_footer_component_647237.htm&amp;release=264.0.0&amp;type=5" title="Provide your mobile Policyholder site users with links to helpful resources with the Mobile Insurance Footer component. We have included placeholder links that you can replace with your own links.">Mobile Insurance Footer Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Mobile</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Provide your mobile Policyholder site users with links to helpful resources with the Mobile Insurance Footer component. We have included placeholder links that you can replace with your own links.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_home_header_component_647404.htm&amp;release=264.0.0&amp;type=5" title="Welcome your user to their own personalized Policyholder site with the Insurance Home Header component.">Insurance Home Header Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Desktop</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p>Data Mapper:</p>
              <p style="margin-bottom:0;">InsExtractAccountDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Welcome your user to their own personalized Policyholder site with the Insurance Home Header component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_home_header_component_647480.htm&amp;release=264.0.0&amp;type=5" title="Welcome your mobile user to their own personalized Policyholder site with the Mobile Insurance Home Header component.">Mobile Insurance Home Header Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Mobile</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p>Data Mapper:</p>
              <p style="margin-bottom:0;">InsExtractAccountDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Welcome your mobile user to their own personalized Policyholder site with the Mobile Insurance Home Header component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_open_claims_component_647727.htm&amp;release=264.0.0&amp;type=5" title="Show your Policyholder site users a snapshot of their open claims, and link them to additional information about the claims with the Insurance Open Claims component.">Insurance Open Claims Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Desktop</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">Data source called in child component</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Show your Policyholder site users a snapshot of their open claims, and link them to additional information about the claims with the Insurance Open Claims component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_open_claims_component_647894.htm&amp;release=264.0.0&amp;type=5" title="Show your mobile Policyholder users a snapshot of their open claims, and link them to additional information about the claims with the Mobile Insurance Open Claims component.">Mobile Insurance Open Claims Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Mobile</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">Data source called in child component</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Show your mobile Policyholder users a snapshot of their open claims, and link them to additional information about the claims, with the Mobile Insurance Open Claims component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_open_claims_child_component_647795.htm&amp;release=264.0.0&amp;type=5" title="Use the Insurance Open Claims Child component to show your Policyholder site users a snapshot of their open claims, and link them to additional information about the claims. It's a child component that sits inside of the Insurance Open Claims container component.">Open Claims Child Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Desktop</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">Data Mapper: InsReadAccountPolicyClaims</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Use the Insurance Open Claims Child component to show your Policyholder site users a snapshot of their open claims, and link them to additional information about the claims. It's a child component that sits inside of the Insurance Open Claims container component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_open_claims_child_component_647961.htm&amp;release=264.0.0&amp;type=5" title="Use the Mobile Insurance Open Claims Child component to show your Policyholder site users a snapshot of their open claims, and link them to additional information about the claims. It's a child component that sits inside of the Mobile Insurance Open Claims container component.">Mobile Insurance Open Claims Child Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Mobile</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">Data Mapper: InsReadAccountPolicyClaims</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Use the Mobile Insurance Open Claims Child component to show your Policyholder site users a snapshot of their open claims, and link them to additional information about the claims. It's a child component that sits inside of the Mobile Insurance Open Claims container component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_policy_list_component_648476.htm&amp;release=264.0.0&amp;type=5" title="Show your Policyholder site users a list of insurance policies they have with the Insurance Policy List component. It's a container component that displays a label and a list of policies in the Insurance Policy List Child component.">Insurance Policy List Component</a>

              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Desktop</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">Data source called in child component</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Show your Policyholder site users a list of insurance policies they have with the Insurance Policy List component. It's a container component that displays a label and a list of policies in the Insurance Policy List Child component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_policy_list_component_648702.htm&amp;release=264.0.0&amp;type=5" title="Show your mobile Policyholder site users a list of insurance policies they have with the Mobile Insurance Policy List component. It's a container component that displays a label and a list of policies in the Mobile Insurance Policy List Child component.">Mobile Insurance Policy List Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Mobile</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">Data source called in child component</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Show your mobile Policyholder site users a list of insurance policies they have with the Mobile Insurance Policy List component. It's a container component that displays a label and a list of policies in the Mobile Insurance Policy List Child component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_policy_list_child_component_648540.htm&amp;release=264.0.0&amp;type=5" title="Display a list of insurance policies your Policyholder site users have with the Insurance Policy List Child component. It's a child component that sits inside of the Policy List component container and displays information about all of the policies the user has.">Insurance Policy List Child Component</a>

              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Desktop</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">Data Mapper: InsReadAccountPolicies</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Display a list of insurance policies your Policyholder site users have with the Insurance Policy List Child component. It's a child component that sits inside of the Insurance Policy List component container and displays information about all of the policies the user has.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_policy_list_child_component_648761.htm&amp;release=264.0.0&amp;type=5" title="Display a list of insurance policies your mobile Policyholder site users have with the Mobile Insurance Policy List Child component. It's a child component that sits inside of the Mobile Insurance Policy List component container and displays information about policies the user has.">Mobile Insurance Policy List Child Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Mobile</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">Data Mapper: InsReadAccountPolicies</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Display a list of insurance policies your mobile Policyholder site users have with the Mobile Insurance Policy List Child component. It's a child component that sits inside of the Mobile Insurance Policy List component container and displays information about all of the policies the user has.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_policy_list_flyout_component_648865.htm&amp;release=264.0.0&amp;type=5" title="Show your Policyholder site users a breakdown of the policy premium, taxes, and fees right on the policy list with the Insurance Policy List Flyout Component. The Insurance Policy List Flyout component is a child of the Insurance Policy List, Mobile Insurance Policy List, and Insurance Policy Details components.">Insurance Policy List Flyout Component</a>


              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Show your Policyholder site users a breakdown of the policy premium, taxes, and fees right on the policy list with the Insurance Policy List Flyout Component. The Insurance Policy List Flyout component is a child of the Insurance Policy List, Mobile Insurance Policy List, and Insurance Policy Details components.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_policy_list_icons_component_648655.htm&amp;release=264.0.0&amp;type=5" title="Display an icon of your choice to denote the type of policy on the policy list with the Insurance Policy List Icons component.">Insurance Policy List Icons Component</a>


              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Display an icon of your choice to denote the type of policy on the Insurance Policy List with the Insurance Policy List Icons component. It's a child component that sits inside of the Insurance Policy List container component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_recent_activity_component_649144.htm&amp;release=264.0.0&amp;type=5" title="Show your Policyholder site users a snapshot of the recent activity on their policies with the Insurance Recent Activity component.">Insurance Recent Activity Component</a>


              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Desktop</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">Data source called in child component</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Show your Policyholder site users a snapshot of the recent activity on their policies with the Insurance Recent Activity component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_recent_activity_component_649287.htm&amp;release=264.0.0&amp;type=5" title="Show your mobile Policyholder site users a snapshot of the recent activity on their policies with the Mobile Insurance Recent Activity component.">Mobile Insurance Recent Activity Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Mobile</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">Data source called in child component</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Show your mobile Policyholder site users a snapshot of the recent activity on their policies with the Mobile Insurance Recent Activity component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_recent_activity_child_component_649207.htm&amp;release=264.0.0&amp;type=5" title="Show your Policyholder site users a snapshot of their recent activity with the Insurance Recent Activity Child component. It's a child component that sits inside of the Insurance Recent Activity container component.">Insurance Recent Activity Child Component</a>


              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Desktop</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">Integration Procedure: InsAccount_GetStories</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Show your Policyholder site users a snapshot of their recent activity with the Insurance Recent Activity Child component . It's a child component that sits inside of the Insurance Recent Activity container component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_recent_activity_child_component_649346.htm&amp;release=264.0.0&amp;type=5" title="Show your mobile Policyholder site users a snapshot of their recent activity with the Mobile Insurance Recent Activity Child component. It's a child component that sits inside of the Mobile Insurance Recent Activity container component.">Mobile Insurance Recent Activity Child Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Mobile</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">Integration Procedure: InsAccount_GetStories</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Show your mobile Policyholder site users a snapshot of their recent activity with the Mobile Insurance Recent Activity Child component . It's a child component that sits inside of the Mobile Insurance Recent Activity container component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e81 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_your_agent_component_649428.htm&amp;release=264.0.0&amp;type=5" title="Your Policyholder site users can view details and contact their agent from the Your Agent component.">Your Agent Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e87 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e93 ">
              <p style="margin-bottom:0;">Data Mapper: InsReadAccountContactDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e99 ">
              <p style="margin-bottom:0;">Your Policyholder site users can view details and contact their agent from the Your Agent component.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Policyholder Policies Page

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d24500e924">
              <p style="margin-bottom:0;">Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d24500e930">
              <p style="margin-bottom:0;">Designed for Desktop, Mobile, or Both?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d24500e936">
              <p style="margin-bottom:0;">Data Source Called</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24500e942">
              <p style="margin-bottom:0;">What it Does</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e924 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_manage_policy_component_647566.htm&amp;release=264.0.0&amp;type=5" title="Quickly provide your Policyholder site users with links to common policy management tasks with the Insurance Manage Policy component.">Insurance Manage Policy Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e930 ">
              <p style="margin-bottom:0;">Desktop</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e936 ">
              <p>Data Mapper:</p>
              <p style="margin-bottom:0;">InsGetPolicyDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e942 ">
              <p style="margin-bottom:0;">Quickly provide your Policyholder site users with links to common policy management tasks with the Insurance Manage Policy component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e924 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_manage_policy_component_647648.htm&amp;release=264.0.0&amp;type=5" title="Quickly link your mobile Policyholder site users to common policy management tasks with the Mobile Insurance Manage Policy component.">Mobile Insurance Manage Policy Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e930 ">
              <p style="margin-bottom:0;">Mobile</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e936 ">
              <p>Data Mapper:</p>
              <p style="margin-bottom:0;">InsGetPolicyDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e942 ">
              <p style="margin-bottom:0;">Quickly link your mobile Policyholder site users to common policy management tasks with the Mobile Insurance Manage Policy component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e924 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_policy_claims_component_648060.htm&amp;release=264.0.0&amp;type=5" title="Show your Policyholder site users a snapshot of their open claims on a policy and link them to additional information about the claims with the Insurance Policy Claims component.">Insurance Policy Claims Component</a>


              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e930 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e936 ">
              <p style="margin-bottom:0;">Data source called in child component</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e942 ">
              <p style="margin-bottom:0;">Show your Policyholder site users a snapshot of their open claims on a policy and link them to additional information about the claims with the Insurance Policy Claims component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e924 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_policy_claims_child_component_648123.htm&amp;release=264.0.0&amp;type=5" title="Use the Insurance Policy Claims Child component to show your Policyholder site users a snapshot of their open claims on a policy and link them to additional information about the claim. It's a child component that sits inside of the Insurance Policy Claims container component.">Insurance Policy Claims Child Component</a>


              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e930 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e936 ">
              <p>Data Mapper:</p>
              <p style="margin-bottom:0;">InsGetPolicyClaimList</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e942 ">
              <p style="margin-bottom:0;">Use the Insurance Policy Claims Child component to show your Policyholder site users a snapshot of their open claims on a policy and link them to additional information about the claim. It's a child component that sits inside of the Insurance Policy Claims container component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e924 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_policy_details_component_648218.htm&amp;release=264.0.0&amp;type=5" title="Show your Policyholder site users details about insured items associated with their policy with the Insurance Policy Details component.">Insurance Policy Details Component</a>


              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e930 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e936 ">
              <p>Insurance Service:</p>
              <p style="margin-bottom:0;">InsuranceAssetHandler:getPolicyDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e942 ">
              <p style="margin-bottom:0;">Show your Policyholder site users details about insured items associated with their policy with the Insurance Policy Details component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e924 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_fsc_insurance_policy_details_component_647316.htm&amp;release=264.0.0&amp;type=5" title="Show your Policyholder site users details about insured items associated with their FSC policy with the FSC Insurance Policy Details component.">FSC Insurance Policy Details Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e930 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e936 ">
              <p>Insurance Service:</p>
              <p style="margin-bottom:0;">InsPolicyService:getPolicyDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e942 ">
              <p style="margin-bottom:0;">Show your Policyholder site users details about insured items associated with their FSC policy with the FSC Insurance Policy Details component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e924 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_policy_header_component_648304.htm&amp;release=264.0.0&amp;type=5" title="Display the policy name and key policy data for your Policyholder Experience site users with the Insurance Policy Header Component.">Insurance Policy Header Component</a>


              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e930 ">
              <p style="margin-bottom:0;">Desktop</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e936 ">
              <p>Data Mapper:</p>
              <p style="margin-bottom:0;">InsGetPolicyDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e942 ">
              <p style="margin-bottom:0;">Display the policy name and key policy data for your Policyholder site users with the Insurance Policy Header Component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e924 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_policy_header_component_648386.htm&amp;release=264.0.0&amp;type=5" title="Display the policy name and key policy data for your mobile Policyholder site users with the Mobile Insurance Policy Header Component.">Mobile Insurance Policy Header Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e930 ">
              <p style="margin-bottom:0;">Mobile</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e936 ">
              <p>Data Mapper:</p>
              <p style="margin-bottom:0;">InsGetPolicyDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e942 ">
              <p style="margin-bottom:0;">Display the policy name and key policy data for your mobile Policyholder site users with the Mobile Insurance Policy Header Component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e924 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_policy_overview_component_648926.htm&amp;release=264.0.0&amp;type=5" title="Show your Policyholder site users key information about their policy with the Insurance Policy Overview Component.">Insurance Policy Overview Component</a>


              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e930 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e936 ">
              <p>Data Mapper:</p>
              <p style="margin-bottom:0;">InsGetPolicyDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e942 ">
              <p style="margin-bottom:0;">Show your Policyholder site users key information about their policy with the Insurance Policy Overview Component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e924 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_policy_transaction_component_649008.htm&amp;release=264.0.0&amp;type=5" title="Show your Policyholder site users recent transactions on their policy with the Insurance Policy Transaction component. It's a container component that displays a label and a list of transactions in the child component.">Insurance Policy Transaction Component</a>


              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e930 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e936 ">
              <p style="margin-bottom:0;">Data source called in child component</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e942 ">
              <p style="margin-bottom:0;">Show your Policyholder site users recent transactions on their policy with the Insurance Policy Transaction component. It's a container component that displays a label and a list of transactions in the Insurance Policy Transaction Child component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e924 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_policy_transaction_child_component_649070.htm&amp;release=264.0.0&amp;type=5" title="Display a list of recent transactions on a policy to your Policyholder site users with the Insurance Policy Transaction Child component. It's a child component that sits inside of the Insurance Policy Transactions container component.">Insurance Policy Transaction Child Component</a>


              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e930 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e936 ">
              <p>Data Mapper:</p>
              <p style="margin-bottom:0;">InsGetPolicyTransactionsList</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d24500e942 ">
              <p style="margin-bottom:0;">Display a list of recent transactions on a policy to your Policyholder site users with the Insurance Policy Transaction Child component. It's a child component that sits inside of the Insurance Policy Transactions container component.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Policyholder Billing Page

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d24500e1375">
              <p style="margin-bottom:0;">Component</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d24500e1381">
              <p style="margin-bottom:0;">Designed for Desktop, Mobile, or Both?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d24500e1387">
              <p style="margin-bottom:0;">Data Source Called</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d24500e1393">
              <p style="margin-bottom:0;">What it Does</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1375 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_description_component_646590.htm&amp;release=264.0.0&amp;type=5" title="Show your Policyholder site users an overview of their billing information with the Insurance Billing Description component.">Insurance Billing Description Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1381 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1387 ">
              <p>Data Mapper:</p>
              <p style="margin-bottom:0;">InsExtractAccountBillingDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1393 ">
              <p style="margin-bottom:0;">Show your Policyholder site users an overview of their billing information with the Insurance Billing Description component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1375 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_description_child_component_646670.htm&amp;release=264.0.0&amp;type=5" title="Use the Insurance Billing Description Child component to show your Policyholder site users an overview of their billing information, and link them to additional information about their billing account. The Insurance Billing Description Child component sits inside of the Insurance Billing Description component container.">Insurance Billing Description Child Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1381 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1387 ">
              <p>Data Mapper:</p>
              <p style="margin-bottom:0;">InsExtractAccountBillingDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1393 ">
              <p style="margin-bottom:0;">Use the Insurance Billing Description Child component to show your Policyholder site users an overview of their billing information, and link them to additional information about their billing account. It's a child component that sits inside of the Insurance Billing Description container component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1375 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_header_component_646904.htm&amp;release=264.0.0&amp;type=5" title="The Insurance Billing Header component displays a Billing info label and the policyholder's name for your Policyholder site users.">Insurance Billing Header Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1381 ">
              <p style="margin-bottom:0;">Desktop</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1387 ">
              <p>Data Mapper:</p>
              <p style="margin-bottom:0;">InsExtractAccountBillingDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1393 ">
              <p style="margin-bottom:0;">Display a Billing info label and the policyholder's name for your Policyholder site users with the Insurance Billing Header component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1375 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_billing_header_component_646997.htm&amp;release=264.0.0&amp;type=5" title="The Mobile Insurance Billing Header component displays a Billing info label and the policyholder's name for your mobile Policyholder site users.">Mobile Insurance Billing Header Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1381 ">
              <p style="margin-bottom:0;">Mobile</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1387 ">
              <p>Data Mapper:</p>
              <p style="margin-bottom:0;">InsExtractAccountBillingDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1393 ">
              <p style="margin-bottom:0;">The Mobile Insurance Billing Header component displays a Billing Info label and the policyholder's name for your mobile Policyholder site users.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1375 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_strategy_child_component_646852.htm&amp;release=264.0.0&amp;type=5" title="Provide your Policyholder site users with billing option strategies the help them manage their accounts with the Insurance Billing Strategy Child component. The Insurance Billing Strategy Child component sits inside of the Insurance Billing Description component.">Insurance Billing Strategy Child Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1381 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1387 ">
              <p>Einstein Strategy Service:</p>
              <p style="margin-bottom:0;">getNBARecommendations</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1393 ">
              <p style="margin-bottom:0;">Provide your Policyholder site users with billing option strategies to help them manage their accounts with the Insurance Billing Strategy Child component. The Insurance Billing Strategy Child component sits inside of the Insurance Billing Description component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1375 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_transaction_component_647090.htm&amp;release=264.0.0&amp;type=5" title="Your Policyholder site users can view a summary of previous transactions on their account on the Insurance Billing Transactions component.">Insurance Billing Transaction Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1381 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1387 ">
              <p>Data Mapper:</p>
              <p style="margin-bottom:0;">InsGetPolicyTransactionDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1393 ">
              <p style="margin-bottom:0;">Your Policyholder site users can view a summary of previous transactions on their account on the Insurance Billing Transactions component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1375 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_policy_billing_child_component_646789.htm&amp;release=264.0.0&amp;type=5" title="Show your Policyholder Experience site users an overview of the amount due for their policies with the Insurance Policy Billing Child component. The Insurance Policy Billing Child component sits inside of the Insurance Billing Description Child component container.">Insurance Policy Billing Child Component</a>
              </p>
            </td>

            <td data-label="Designed for Desktop, Mobile, or Both?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1381 ">
              <p style="margin-bottom:0;">Both</p>
            </td>

            <td data-label="Data Source Called" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1387 ">
              <p>Data Mapper:</p>
              <p style="margin-bottom:0;">InsGetPolicyTransactionDetails</p>
            </td>

            <td data-label="What it Does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d24500e1393 ">
              <p style="margin-bottom:0;">Show your Policyholder site users an overview of the amount due for their policies with the Insurance Policy Billing Child component. The Insurance Policy Billing Child component sits inside of the Insurance Billing Description Child component container.</p>
            </td>

          </tr>
        </tbody>
      </table>

## What's Next?

Ready to get started? Read [Set Up Your Digital Experience Site](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_your_digital_experience_site_649987.htm&release=264.0.0&type=5 "Create an Experience site for your users using the templates provided in the Insurance FSC unmanaged package.").

- **[Mobile Insurance Account Actions Component](https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_account_actions_component_646299.htm&release=264.0.0&type=5)**  
    Quickly provide your mobile Policyholder site users with links to common account management tasks with the Mobile Insurance Account Actions component. The Mobile Insurance Account Actions component sits inside of the Mobile Insurance Header component.
- **[Insurance Account Actions Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_account_actions_component_646375.htm&release=264.0.0&type=5)**  
    Quickly provide your Policyholder site users with links to common account management tasks with the Insurance Account Actions component.
- **[Insurance Articles Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_articles_component_646460.htm&release=264.0.0&type=5)**  
    Show your Policyholder site users interesting and relevant articles to help keep them up-to-date on the latest news about your company with the Insurance Articles Component.
- **[Insurance Billing Description Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_description_component_646590.htm&release=264.0.0&type=5)**  
    Show your Policyholder site users an overview of their billing information with the Insurance Billing Description component.
- **[Insurance Billing Header Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_header_component_646904.htm&release=264.0.0&type=5)**  
    The Insurance Billing Header component displays a Billing info label and the policyholder's name for your Policyholder site users.
- **[Mobile Insurance Billing Header Component](https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_billing_header_component_646997.htm&release=264.0.0&type=5)**  
    The Mobile Insurance Billing Header component displays a Billing info label and the policyholder's name for your mobile Policyholder site users.
- **[Insurance Billing Transaction Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_billing_transaction_component_647090.htm&release=264.0.0&type=5)**  
    Your Policyholder site users can view a summary of previous transactions on their account on the Insurance Billing Transactions component.
- **[Insurance Footer Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_footer_component_647161.htm&release=264.0.0&type=5)**  
    Provide your Policyholder site users with links to helpful resources with the Insurance Footer component. We have included placeholder links that you can replace with your own links.
- **[Mobile Insurance Footer Component](https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_footer_component_647237.htm&release=264.0.0&type=5)**  
    Provide your mobile Policyholder site users with links to helpful resources with the Mobile Insurance Footer component. We have included placeholder links that you can replace with your own links.
- **[FSC Insurance Policy Details Component](https://help.salesforce.com/s/articleView?id=ind.insurance_fsc_insurance_policy_details_component_647316.htm&release=264.0.0&type=5)**  
    Show your Policyholder site users details about insured items associated with their FSC policy with the FSC Insurance Policy Details component.
- **[Insurance Home Header Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_home_header_component_647404.htm&release=264.0.0&type=5)**  
    Welcome your user to their own personalized Policyholder site with the Insurance Home Header component.
- **[Mobile Insurance Home Header Component](https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_home_header_component_647480.htm&release=264.0.0&type=5)**  
    Welcome your mobile user to their own personalized Policyholder site with the Mobile Insurance Home Header component.
- **[Insurance Manage Policy Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_manage_policy_component_647566.htm&release=264.0.0&type=5)**  
    Quickly provide your Policyholder site users with links to common policy management tasks with the Insurance Manage Policy component.
- **[Mobile Insurance Manage Policy Component](https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_manage_policy_component_647648.htm&release=264.0.0&type=5)**  
    Quickly link your mobile Policyholder site users to common policy management tasks with the Mobile Insurance Manage Policy component.
- **[Insurance Open Claims Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_insurance_open_claims_component_647727.htm&release=264.0.0&type=5)**  
    Show your Policyholder site users a snapshot of their open claims, and link them to additional information about the claims with the Insurance Open Claims component.
- **[Mobile Insurance Open Claims Component](https://help.salesforce.com/s/articleView?id=ind.insurance_mobile_insurance_open_claims_component_647894.htm&release=264.0.0&type=5)**  
    Show your mobile Policyholder users a snapshot of their open claims, and link them to additional information about the claims with the Mobile Insurance Open Claims component.
- **[Insurance Policy Claims Component](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_claims_component_648060.htm&release=264.0.0&type=5)**  
    Show your Policyholder site users a snapshot of their open claims on a policy and link them to additional information about the claims with the Insurance Policy Claims component.
- **[Insurance Policy Details Component](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_details_component_648218.htm&release=264.0.0&type=5)**  
    Show your Policyholder site users details about insured items associated with their policy with the Insurance Policy Details component.
- **[Insurance Policy Header Component](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_header_component_648304.htm&release=264.0.0&type=5)**  
    Display the policy name and key policy data for your Policyholder Experience site users with the Insurance Policy Header Component.
- **[Mobile Insurance Policy Header Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_policy_header_component_648386.htm&release=264.0.0&type=5)**  
    Display the policy name and key policy data for your mobile Policyholder site users with the Mobile Insurance Policy Header Component.
- **[Insurance Policy List Component](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_list_component_648476.htm&release=264.0.0&type=5)**  
    Show your Policyholder site users a list of insurance policies they have with the Insurance Policy List component. It's a container component that displays a label and a list of policies in the Insurance Policy List Child component.
- **[Mobile Insurance Policy List Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_policy_list_component_648702.htm&release=264.0.0&type=5)**  
    Show your mobile Policyholder site users a list of insurance policies they have with the Mobile Insurance Policy List component. It's a container component that displays a label and a list of policies in the Mobile Insurance Policy List Child component.
- **[Insurance Policy List Flyout Component](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_list_flyout_component_648865.htm&release=264.0.0&type=5)**  
    Show your Policyholder site users a breakdown of the policy premium, taxes, and fees right on the policy list with the Insurance Policy List Flyout Component. The Insurance Policy List Flyout component is a child of the Insurance Policy List, Mobile Insurance Policy List, and Insurance Policy Details components.
- **[Insurance Policy Overview Component](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_overview_component_648926.htm&release=264.0.0&type=5)**  
    Show your Policyholder site users key information about their policy with the Insurance Policy Overview Component.
- **[Insurance Policy Transaction Component](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_transaction_component_649008.htm&release=264.0.0&type=5)**  
    Show your Policyholder site users recent transactions on their policy with the Insurance Policy Transaction component. It's a container component that displays a label and a list of transactions in the child component.
- **[Insurance Recent Activity Component](https://help.salesforce.com/s/articleView?id=ind.insurance_recent_activity_component_649144.htm&release=264.0.0&type=5)**  
    Show your Policyholder site users a snapshot of the recent activity on their policies with the Insurance Recent Activity component.
- **[Mobile Insurance Recent Activity Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_mobile_insurance_recent_activity_component_649287.htm&release=264.0.0&type=5)**  
    Show your mobile Policyholder site users a snapshot of the recent activity on their policies with the Mobile Insurance Recent Activity component.
- **[Your Agent Component](https://help.salesforce.com/s/articleView?id=ind.insurance_your_agent_component_649428.htm&release=264.0.0&type=5)**  
    Your Policyholder site users can view details and contact their agent from the Your Agent component.
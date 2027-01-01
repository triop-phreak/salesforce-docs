---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54e8ba545af196348dda8fd8f279c2bddb9da45b906b27fc636cbe154944583d
title: Enable Net Zero Cloud Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_enable_add_netzero_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 114fb618ee84670b3b0a962cc97639c6d8da840b1e5a597d6d5172d393f93b04
description: Calculate carbon emissions and generate reports in Net Zero Cloud. You can choose which features to turn on.
products:
  - Net Zero
release: "264"
---
# Enable Net Zero Cloud Features

Calculate carbon emissions and generate reports in Net Zero Cloud. You can choose which features to turn on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16047e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e78 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e78 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e78 ">To enable <span>Net Zero Cloud</span> features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e78 ">Manage <span>Net Zero Cloud</span> Settings</td>

          </tr>
        </tbody>
      </table>

Net Zero Cloud offers two org license editions to enable a specific set of features: Starter and Growth. Starter includes 100 user licenses and Growth includes 500 user licenses. Your organization can purchase additional Net Zero Cloud user licenses.

1. From Setup, in the Quick Find box, enter Net Zero, and then select **Net Zero Settings**.
2. Turn on Manage Carbon Accounting.
3. Turn on these Net Zero Cloud settings as needed.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d16047e167"><span>Net Zero Cloud</span> Setting</th>
                <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d16047e172">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16047e175">Starter License</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16047e178">Growth License</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 ">Manage Building Energy Intensity</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">Search for and calculate building energy intensities, and use them to fill
                  data gaps.</td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">√</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 ">Manage Data Gaps</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">Identify and fill energy-related data gaps automatically. </td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">√</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 ">Manage Scope 3 Procurement Hub</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">
                  <p style="margin-bottom:0;" dir="ltr">Manage procurement categories and map them to standard procurement
                    emission categories.</p>
                </td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">&nbsp;</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 ">Manage Emissions Target</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">Set company-level targets for emissions based on the emissions activity and
                  by year.</td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">&nbsp;</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 ">Manage Carbon Emissions Forecast</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">Forecast emissions for future years based on advanced account
                  forecasting.</td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">&nbsp;</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 ">Manage Waste-Related Data</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">Track waste-related data and calculate the related emissions and
                  footprint.</td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">&nbsp;</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 ">Manage Supplier Sustainability Data</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">Collaborate with suppliers and track their sustainability data. </td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">&nbsp;</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">
                  <p>√</p>
                  <p style="margin-bottom:0;">Requires the External Engagement Management add-on license.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 ">Allocate Scorecard Emissions Based on Spent Amount </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">Allocate the final scorecard emissions based on the ratio of the
                  procurement item's spent amount and the total spent amount. </td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">&nbsp;</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 ">Allocate Carbon Credits</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">Allocate carbon credits to offset the unavoidable emissions.</td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">&nbsp;</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 ">Manage Water Accounting</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">Track water-related activities, such as consumption, withdrawal, and
                  discharge.</td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">&nbsp;</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 ">Manage Environmental, Social, and Governance Programs</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">Manage environmental, social, and governance initiatives to track progress
                  and measure the impact on reducing emissions.</td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">&nbsp;</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 ">Store Calculation Metadata for Calculation Export</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">
                  <p>Store calculation metadata used for calculation export. This feature
                    increases the CPU usage while updating energy use records and can affect the
                    performance of Apex code that updates these records.</p>
                  <p style="margin-bottom:0;">To populate the
                    calculation detail in existing energy use records, perform a recalculation on
                    the record. See <a href="https://help.salesforce.com/s/articleView?id=ind.netzero_manager_export_carbon_calculations.htm&amp;type=5&amp;language=en_US" target="_blank">Export Carbon
                      Calculations</a>.</p>
                </td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">√</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 ">Manage Social and Governance</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">Generate reports for social and governance data.</td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">√</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">√</td>

              </tr>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 ">Manage Materiality Assessments</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">Create and conduct materiality assessment surveys to evaluate the relative
                  importance of environmental, social, and governance topics in your
                  business.</td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">&nbsp;</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">
                  <p>√</p>
                  <p style="margin-bottom:0;">Requires the Materiality Assessment Add-On license and
                    SurveyUsage1000ResponseLimit </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 "> Organizational Boundaries: Two-Level Organizational Hierarchy</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">
                  <p>Extend the organizational boundaries to set hierarchy for carbon accounting
                    and social and governance data reporting within an organization's structure to
                    one level of child organizations, enabling two levels of organizational
                    hierarchy.</p>
                  <p>Partners, such as portfolio companies, can provide their
                    consumption data by using Experience Cloud.</p>
                  <p style="margin-bottom:0;">Salesforce recommends that
                    you don’t turn off this setting in case carbon data relates to various
                    accounts. If you must turn off this feature, make sure that you remove the
                    account name from the emissions source and inventory records.</p>
                </td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">&nbsp;</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">
                  <p>√</p>
                  <p style="margin-bottom:0;">Each external partner requires the <span>Net Zero Cloud</span> -
                    Multi-Organization Support add-on license. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Net Zero Cloud Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e167 "> Organizational Boundaries: Multilevel Organizational Hierarchy</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e172 ">
                  <p>Extend the organizational boundaries to set hierarchy for carbon accounting
                    and social and governance data reporting within an organization's structure to
                    multiple levels of child organizations. Partners, such as portfolio companies,
                    can provide their consumption data by using Experience Cloud.</p>
                  <p style="margin-bottom:0;">You can't turn
                    this setting off after you turn it on.</p>
                </td>

                <td data-label="Starter License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e175 ">&nbsp;</td>

                <td data-label="Growth License" class="slds-cell-wrap" style="vertical-align:top;" headers="d16047e178 ">
                  <p>√</p>
                  <p style="margin-bottom:0;">Each external partner requires the <span>Net Zero Cloud</span> -
                    Multi-Organization Support add-on license. </p>
                </td>

              </tr>
            </tbody>
          </table>
    
    After you turn on the Net Zero Cloud settings, confirm that the relevant tab is visible in the Lightning Experience App Launcher and navigation menus. See [Tab Settings](https://help.salesforce.com/s/articleView?id=platform.permissions_tab_settings_ref.htm&type=5&language=en_US).

- **[Enable Einstein for Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_einstein_settings_for_netzero.htm&release=264.0.0&type=5)**  
    Use Einstein generative AI to gain insights into your environmental impact, fasttrack your sustainability efforts, and make it easier than ever to track progress and meet your net zero targets.
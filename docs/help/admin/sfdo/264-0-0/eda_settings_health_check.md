---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6968244101dc87b9c53adc0fa34b1c9933d555bcf0170cb14cd153808a5b143
title: Settings Health Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_settings_health_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_settings_health_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cec7f998bc29a7747f9ab3913a10b933f167d46c1428fb111fc0007056e43922
description: Identify configuration errors in EDA Settings and related settings.
products:
  - Education
release: "264"
---
# Settings Health Check

Identify configuration errors in EDA Settings and related settings.

- **[Settings Health Check](https://help.salesforce.com/s/articleView?id=sfdo.eda_settings_health_check.htm&release=264.0.0&type=5)**  
    Run Settings Health Check to look for configuration errors in EDA Settings and related settings in Setup.
- **[Access Settings Health Check](https://help.salesforce.com/s/articleView?id=sfdo.eda_settings_health_check.htm&release=264.0.0&type=5)**  
    The way you access Settings Health Check depends on the version of EDA you originally installed.
- **[Run Settings Health Check](https://help.salesforce.com/s/articleView?id=sfdo.eda_settings_health_check.htm&release=264.0.0&type=5)**  
    Run settings health check from Education Cloud Settings in Education Data Architecture.
- **[Settings Health Check Guidelines](https://help.salesforce.com/s/articleView?id=sfdo.eda_settings_health_check.htm&release=264.0.0&type=5)**  
    Keep these guidelines in mind for specific checks.

## Settings Health Check

Run Settings Health Check to look for configuration errors in EDA Settings and related settings in Setup.

Settings Health Check reports passed and failed validations and recommends fixes for errors it finds. Settings Health Check validates EDA Settings related to Accounts, Affiliation mappings, Reciprocal settings, and Course Connections. For example, if more than one Affiliation mapping specifies the same Account record type, that validation fails. If a mapping involves an Account record type that isn't marked Active in Setup or doesn't exist, those validations fail, too.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)

Note My Domain must be enabled in your org or you won’t be able to access Settings Health Check. To verify that it’s enabled, go to Setup, then search for and select **My Domain**. To learn more, see [My Domain](https://help.salesforce.com/articleview?id=domain_name_overview.htm) in Salesforce Help.

## Access Settings Health Check

The way you access Settings Health Check depends on the version of EDA you originally installed.

- If you started with EDA 1.114 or earlier and you can see the Health Check tab in your org, remove access to it for all profiles and, instead, access Health Check from the Education Cloud Settings tab.

- If you started with EDA 1.114 or later, access Settings Health Check from the Education Cloud Settings tab.

To add the Education Cloud Settings tab to your org, see [Education Cloud Settings](https://help.salesforce.com/s/articleview?id=sfdo.eda_education_cloud_settings.htm).

## Run Settings Health Check

Run settings health check from Education Cloud Settings in Education Data Architecture.

From the Education Cloud Settings tab:

1. From Tools, click **Go to Settings Health Check**.
2. Click **Run Settings Health Check**.
3. When Settings Health Check completes, follow the recommended fix for any failed checks, and then rerun Settings Health Check.

## Settings Health Check Guidelines

Keep these guidelines in mind for specific checks.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29698e219">Settings Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29698e222">Validation Logic</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Settings Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29698e219 ">Affiliation Mappings</td>

              <td data-label="Validation Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d29698e222 ">
                <ul>
                  <li>
                    <p>Validation applies to all Affiliation mappings, including preconfigured and custom mappings.</p>
                  </li>

                  <li>
                    <p>Account record types used in Affiliation mappings fail validation unless they're marked Active.</p>
                  </li>

                  <li>
                    <p>Validation of Auto-Enrollment Status and Auto-Enrollment Role values applies to only the Affiliation mappings that have Auto-Enrollment selected.</p>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Settings Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29698e219 ">Course Connections</td>

              <td data-label="Validation Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d29698e222 ">Student and Faculty Course Connection record type validation applies only if Course Connection Record Types is enabled in EDA Settings. </td>

            </tr>
            <tr class="">
              <td data-label="Settings Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d29698e219 ">Reciprocal Relationships</td>

              <td data-label="Validation Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d29698e222 ">
                <ul>
                  <li>
                    <p>Validation applies to all Reciprocal Relationships, including preconfigured and custom settings.</p>
                  </li>

                  <li>
                    <p>Validation applies to all Reciprocal Relationships&nbsp;even if they aren’t marked Active.</p>
                  </li>

                  <li>
                    <p>Validation assumes that you're using List Setting as the Reciprocal Method for creating Reciprocal Relationships. If you're using the Value Inversion method, validation still applies, but reported errors aren't meaningful. </p>
                  </li>

                </ul>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> For details about avoiding Settings Health Check failures, see <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_configure_relationships_settings.htm" target="_blank">Configure Relationship Settings</a> and <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_relationship.htm" target="_blank">Relationship</a>.</div>
                  </div>
                </div>
              </td>

            </tr>
          </tbody>
        </table>
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cae2ab175625967c007e0cdf4286578cac448c4b7defe6d894fc506d5be36513
title: Common Errors While Importing Mobile App Themes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_common_errors_mob_app_themes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_common_errors_mob_app_themes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c313843246aeef10d21bbe853874ed67c4ba51571770b4a507c503435b9080f8
description: Review common errors, causes, and resolutions when importing a mobile app theme fails.
products:
  - Consumer Goods
release: "264"
---
# Common Errors While Importing Mobile App Themes

Review common errors, causes, and resolutions when importing a mobile app theme fails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5754e70">Error</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5754e73">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5754e76">Resolution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e70 ">An error occurred during the import of theme &lt;ThemeName&gt;. Make sure that
              the import file is valid. The theme exists and won’t be overwritten.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e73 ">A theme with the same name exists in the mobile app theme.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e76 ">
              <ul>
                <li>Ensure that you select the Overwrite existing theme checkbox in the Import
                  Mobile App Theme window.</li>

                <li>If you want a copy of this theme, change the mobile app theme name in the
                  theme file, and then import the mobile app theme again.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e70 ">An error occurred during the import of theme &lt;ThemeName&gt;. Make sure that
              the import file is valid. Existing core theme can only be replaced by a core theme.
              Make sure that the theme to be imported is also a core theme!</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e73 ">You tried to import a non-core theme into a core theme.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e76 ">Ensure that the theme you import is a core theme by verifying that the value
              for the Core field in the theme file is true. To import a non-core theme, set the
              value of the Core field to true.</td>

          </tr>
          <tr class="">
            <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e70 ">An error occurred during the import of the theme. Make sure that the import
              file is valid. Object ACS_Mobility_Theme__c not found in the Import file.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e73 ">When a mobile theme name isn’t mentioned in the .csv file as part of the
              Sync_Mobile_App_Theme__c object's data record.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e76 ">Ensure that the theme name is mentioned in the CSV file.</td>

          </tr>
          <tr class="">
            <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e70 ">An error occurred during the import of the theme. Make sure that the import
              file is valid. Theme information isn’t complete or invalid.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e73 ">When basic theme details such as, Name, Description, and Label Languages aren’t
              mentioned in the .csv file as part of the Sync_Mobile_App_Theme__c object's data
              record.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e76 ">Ensure that the basic theme details are mentioned in the .csv file.</td>

          </tr>
          <tr class="">
            <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e70 ">An error occurred during the import of the theme. Make sure that the import
              file is valid. Unsupported import object specified in import file.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e73 ">The Sync_Mobile_App_Theme__c object name is incorrect in the theme
              file.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e76 ">
              <p>Enter the correct object name in the .csv file.&nbsp;Only 3 objects are allowed for
                import in the file:</p>
              <ul>
                <li>Sync_Mobile_App_Macro__c</li>
                <li>Sync_Mobile_App_Theme__c</li>
                <li>Sync_Mobile_App_Component__c</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e70 ">An error occurred during the import of theme &lt;ThemeName&gt;. Make sure that
              the import file is valid. Component Setting information isn’t complete or
              invalid.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e73 ">The property or value of the component settings is incorrectly defined. For
              example, you defined an RGBA value incorrectly as #but1(0.5, a)#.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d5754e76 ">Ensure that all the properties and values of the component settings are
              valid.</td>

          </tr>
        </tbody>
      </table>

When you try to import a mobile app theme, the import operation sometimes fails with an error message if the theme file requirements aren’t met. Check the list of the common errors and the possible reasons or resolutions. The import file size must be less than or equal to 500 KB.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43b9d025bf8bb5b0f901065f91ca0509f529c810ad7280a2536fe427004fcc80
title: Automate Workflows with Predefined Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_utlization_management_define_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_define_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 677a0b77db51d6cd76440d12ed70109d2ebbc7e6c6fb73f7e1d4b88ebcfbfbc7
description: Simplify and expedite reviews of authorization requests by using built-in business rules and logic. Use the predefined expression set templates and define decision matrices to perform automatic validation, reduce administrative errors, and cut down on repetitive tasks.
products:
  - Health
release: "264"
---
# Automate Workflows with Predefined Rules

Simplify and expedite reviews of authorization requests by using built-in business rules and logic. Use the predefined expression set templates and define decision matrices to perform automatic validation, reduce administrative errors, and cut down on repetitive tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d182224e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182224e66 ">To define decision matrices and expression sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182224e66 ">RuleEngine Designer permission set</td>

          </tr>
        </tbody>
      </table>

Utilization Management provides these prebuilt expression set templates that are readily integrated with the Omniscript processes:

- HealthCloudUM\_AutoApproval - Validates if an authorization request can be auto-approved without reviews
- HealthCloudUM\_DocsChecklist - Validates if an authorization request includes the required clinical documents
- HealthCloudUM\_NeedAssessment - Validates if the diagnostic and service codes requested in an authorization require approval

In tandem with these predefined expression set templates, you must define a set of decision matrices to obtain rule-based workflow automation.

1. From the App Launcher, find and select **Lookup Tables**.
2. Click **New**, select **Decision Matrix**, and then click **Next**.
3. Use the following table to define the required decision matrices:
    1. Enter the name for the decision matrix.
    2. Set the Type as Standard.
    3. Click **Save**.
    4. Select the Related tab and then open the decision matrix version.
    5. Click **Add Column** to add input and output columns for each decision matrix as specified, and then save your changes.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <thead class="slds-text-title_caps ">
                  <tr><th class="slds-cell-wrap" scope="col" id="d182224e178"> Decision Matrix Name</th>
                  <th class="slds-cell-wrap" scope="col" id="d182224e181"> Purpose </th>
                  <th class="slds-cell-wrap" scope="col" id="d182224e184">Columns for Input Data </th>
                  <th class="slds-cell-wrap" scope="col" id="d182224e187">Columns for Output Data</th>
                </tr></thead>
                <tbody><tr class="">
                  <td class="slds-cell-wrap" data-label="Decision Matrix Name" headers="d182224e178"> HealthCloudUM_DocsChecklist </td>
                  <td class="slds-cell-wrap" data-label="Purpose" headers="d182224e181">Defines the list of mandatory documents required for a request type and
                    region.</td>
                  <td class="slds-cell-wrap" data-label="Columns for Input Data" headers="d182224e184">
                    <ul>
                      <li>RequestType (Text)</li>

                      <li> Region (Text)</li>

                    </ul>

                  </td>
                  <td class="slds-cell-wrap" data-label="Columns for Output Data" headers="d182224e187">Files (Text) <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                      <div class="slds-media slds-media_responsive">
                        <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png" alt="Note"></span></div>
                        <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Provide a comma-separated list of document
                          names.</div>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Decision Matrix Name" headers="d182224e178">NeedAssessmentRuleIndividualPlanConditions</td>
                  <td class="slds-cell-wrap" data-label="Purpose" headers="d182224e181">Indicates if authorization is required for a member who has an individual member
                    plan.</td>
                  <td class="slds-cell-wrap" data-label="Columns for Input Data" headers="d182224e184">
                    <ul>
                      <li>ServiceCode (Text)</li>

                      <li>RequestType (Text)</li>

                      <li> PlanName (Text) </li>

                      <li>City (Text) </li>

                      <li>State (Text)</li>

                    </ul>

                  </td>
                  <td class="slds-cell-wrap" data-label="Columns for Output Data" headers="d182224e187">Output (Text)<ul>
                      <li>Required</li>
                      <li>NotRequired</li>
                    </ul>
                  </td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Decision Matrix Name" headers="d182224e178">NeedAssessmentRuleGroupPlanConditions</td>
                  <td class="slds-cell-wrap" data-label="Purpose" headers="d182224e181">Indicates if authorization is required for a member who has a group member
                    plan.</td>
                  <td class="slds-cell-wrap" data-label="Columns for Input Data" headers="d182224e184">
                    <ul>
                      <li>ServiceCode (Text)</li>

                      <li> RequestType (Text)</li>

                      <li> PlanName (Text) </li>

                      <li>City (Text) </li>

                      <li>State (Text)</li>

                    </ul>

                  </td>
                  <td class="slds-cell-wrap" data-label="Columns for Output Data" headers="d182224e187">Output (Text)<ul>
                      <li>Required</li>
                      <li>NotRequired</li>
                    </ul>
                  </td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Decision Matrix Name" headers="d182224e178">HealthCloudUM_AutoApproval </td>
                  <td class="slds-cell-wrap" data-label="Purpose" headers="d182224e181">Indicates if authorization requests with a combination of specific input
                    parameters can be automatically approved.</td>
                  <td class="slds-cell-wrap" data-label="Columns for Input Data" headers="d182224e184">
                    <ul>
                      <li>RequestType (Text)</li>

                      <li>ServicingProviderInNetwork (Boolean)</li>

                      <li>ServiceCode (Text)</li>

                      <li> IsMemberActive (Boolean)</li>

                      <li> MemberPlanLOB (Text)</li>

                    </ul>

                  </td>
                  <td class="slds-cell-wrap" data-label="Columns for Output Data" headers="d182224e187">IsAutoApproved (Boolean)</td>
                </tr>
              </tbody></table>
4. Add rows and values for each decision matrix, and then save your changes.
5. Edit the decision matrix version and set it to **Active**.
6. Save your work.
7. From the App Launcher, find and select **Expression Set Templates**.
8. Save new versions of each of these predefined expression set templates with the same name: HealthCloudUM\_AutoApproval, HealthCloudUM\_DocsChecklist, and HealthCloudUM\_NeedAssessment.
9. From the Expression Set Properties, set the rank as **1**.
10. Save and activate the expression set.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)
    
    Important Use the same name and input and output structure of the expression sets for accurate integration with the predefined Omniscripts.

Now, when your users create and review authorization requests, the Omniscript process refers to the predefined rules and validates the request details.

#### See Also

- [_Salesforce Help_: Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5&language=en_US)
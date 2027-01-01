---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75f106ce97783536c37af5fce268dee2a6e2a645c81f9ee91b205b8a55d3e6fe
title: Manage Medication Recommendations for Patients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/medication_management_add_recommendation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.medication_management_add_recommendation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ac7ec5c1f2f16b4763bb0c506f6f24f183856e5209f038f092c4f8a71917b2c
description: Use the Recommendations section to see a consolidated list of recommendations that you added during the current medication reconciliation. From here, you can create, change, or remove a recommendation, or add more specifics to a recommendation such as notes for the provider and patient.
products:
  - Health
release: "264"
---
# Manage Medication Recommendations for Patients

Use the Recommendations section to see a consolidated list of recommendations that you added during the current medication reconciliation. From here, you can create, change, or remove a recommendation, or add more specifics to a recommendation such as notes for the provider and patient.

### Required Editions

When creating recommendations, you have the flexibility to add the same recommendation to multiple medications or add a generic recommendation at the reconciliation level. The generic recommendations aren’t specific to any medication but are based on your observations of the patient’s medication regimen and health history. They can relate to potential lifestyle changes, filling care gaps, and more.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                and the Medication Management Add-On license</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153070e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153070e69 ">To manage patient’s medication recommendations</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153070e69 ">
              <ul>
                <li>Create, Read, and Update permissions on the following objects:<ul>
                    <li>Account</li>
                    <li>Medication Reconciliation</li>
                  </ul>
                </li>

                <li>Create, Read, Update, and Delete permissions on the following objects: <ul>
                    <li>Medication Reconciliation Recommendation</li>
                    <li>Medication Reconciliation Statement Recommendation</li>
                  </ul>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to the Recommendations section of the Medication Reconciliation tab.
2. Review the list of recommendations and update them to add more details.
3. To create a recommendation, click **Add Recommendation**. In the New Recommendation window, enter a recommendation name and select the recommended type and subtype.
4. To link the new recommendation to multiple medications, click **Add recommendation to one or more medications** and select the medications. If you don’t select a medication, the recommendation is added directly to the reconciliation.
5. Save your changes.
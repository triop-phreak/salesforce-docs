---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed766dd82d584f801c7559b6a40cb5fb9ca4cad85d48d12f781847ce77408099
title: Set Org-Level Care Metric Targets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_set_org_level_care_metric_target.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_set_org_level_care_metric_target.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8591a69bd9d2be9bbead602d09954a231e439d1f37e31d8722a28b3f009e9236
description: Care metric targets represent health care goals. As an admin, you can set org-level care metric targets that care coordinators can use as a starting point when creating targets for specific patients. Setting org-level care metric targets is optional.
products:
  - Health
release: "264"
---
# Set Org-Level Care Metric Targets

Care metric targets represent health care goals. As an admin, you can set org-level care metric targets that care coordinators can use as a starting point when creating targets for specific patients. Setting org-level care metric targets is optional.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d134441e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134441e66 ">To create Care Metric Target records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134441e66 ">Edit on CareMetricTarget</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Care Metric Targets**.
2. Click **New**.
3. Enter a Care Metric Target name. For example, Daily Exercise.
4. Leave the Patient field blank to make this an org-level target.
5. Search for and select a code set, for example, Exercise.
6. Search for and select a unit of measure.
7. Enter a start date for the target value to take effect.
8. Choose a type of care metric target value.
    
    If you select MIN, MAX, or EXACT, enter a numeric value for the care metric target.
    
    If you select RANGE, enter upper limit and lower limit values.
    
    If you select BOOLEAN, select **Outcome Positive**.
9. Save your changes.
10. Repeat these steps for all other org-level care metric targets.
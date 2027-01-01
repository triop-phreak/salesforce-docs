---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff67d1ccf43b8ef3bbb148857ba3415cb608a2e8c68adfbfba12214d4e6bf98b
title: Configure a Code Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_configure_codeset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_configure_codeset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dd34bb8eeec44b235a44cd7eac295d9e049ff5966669a0324fe44c85bb761df
description: In pharmacy benefits verification, code sets define the metrics that explain the patients’ pharmacy benefits coverage status code. For example, covered, not covered, or covered with restrictions.
products:
  - Life Sciences
release: "264"
---
# Configure a Code Set

In pharmacy benefits verification, code sets define the metrics that explain the patients’ pharmacy benefits coverage status code. For example, covered, not covered, or covered with restrictions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d257735e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d257735e66 ">To create a code set a record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d257735e66 ">
              <p>Health Cloud Starter (for Life Sciences Cloud) permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Health Cloud Foundation (for Health Cloud) permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

To create code set records, you must first configure the picklist values for the Code Set Type field. Picklist values for the Code Set Type field aren’t provided by default. Based on the requirements of the organization, admins must add picklist values for the field in Object Manager.

1. Configure the picklist values for the Code Set Type field on the Code Set object.
    1. From the object management settings for code set object, go to Fields and Relationships.
    2. Select **Code Set Type**.
    3. In the Picklist Values section, click **New**.
    4. Enter Coverage Status Code.
    5. Save your changes.
2. Create code set records.
    1. From the App Launcher, find and select **Code Sets**.
    2. Click **New**.
    3. Enter a name and code.
        
        For instance, add a code value Covered, Not Covered, or Covered with Restrictions for the Coverage Status Code type code sets.
    4. In Code Set Type, select **Coverage Status Code**.
    5. Select **Active**, and save your changes.